import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { setActivePinia, createPinia } from 'pinia'
import App from '../src/App.vue'
import { useAuthStore } from '../src/stores/auth'

describe('App', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('shows auth form when not logged in', () => {
    const wrapper = mount(App)
    expect(wrapper.text()).toContain('随心记')
    expect(wrapper.text()).toContain('进入随心记')
    expect(wrapper.find('form').exists()).toBe(true)
  })

  it('shows main app when logged in', () => {
    const auth = useAuthStore()
    auth.register('alice', '123456')
    const wrapper = mount(App)
    expect(wrapper.find('textarea').exists()).toBe(true)
    expect(wrapper.find('.note-list').exists()).toBe(true)
  })
})
