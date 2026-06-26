import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { setActivePinia, createPinia } from 'pinia'
import AuthForm from '../../src/components/AuthForm.vue'
import { useAuthStore } from '../../src/stores/auth'

describe('AuthForm', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('renders username and password inputs', () => {
    const wrapper = mount(AuthForm)
    expect(wrapper.find('input[type="text"]').exists()).toBe(true)
    expect(wrapper.find('input[type="password"]').exists()).toBe(true)
  })

  it('registers a new user and emits success', async () => {
    const wrapper = mount(AuthForm)
    await wrapper.find('input[type="text"]').setValue('alice')
    await wrapper.find('input[type="password"]').setValue('123456')
    await wrapper.find('form').trigger('submit')
    expect(useAuthStore().currentUser?.username).toBe('alice')
    expect(wrapper.emitted('success')).toBeTruthy()
  })

  it('switches to login mode for existing user', async () => {
    const auth = useAuthStore()
    auth.register('alice', '123456')
    auth.logout()
    const wrapper = mount(AuthForm)
    await wrapper.find('input[type="text"]').setValue('alice')
    await wrapper.find('input[type="password"]').setValue('123456')
    await wrapper.find('form').trigger('submit')
    expect(useAuthStore().currentUser?.username).toBe('alice')
  })

  it('shows error on duplicate registration with wrong password', async () => {
    const auth = useAuthStore()
    auth.register('alice', '123456')
    auth.logout()
    const wrapper = mount(AuthForm)
    await wrapper.find('input[type="text"]').setValue('alice')
    await wrapper.find('input[type="password"]').setValue('wrongpass')
    await wrapper.find('form').trigger('submit')
    expect(wrapper.text()).toContain('用户名或密码错误')
  })
})
