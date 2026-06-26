import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { setActivePinia, createPinia } from 'pinia'
import AppHeader from '../../src/components/AppHeader.vue'
import { useAuthStore } from '../../src/stores/auth'

describe('AppHeader', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('renders app title', () => {
    const wrapper = mount(AppHeader)
    expect(wrapper.text()).toContain('随心记')
  })

  it('shows username when logged in', () => {
    const auth = useAuthStore()
    auth.register('alice', '123456')
    const wrapper = mount(AppHeader)
    expect(wrapper.text()).toContain('alice')
    expect(wrapper.find('[data-testid="logout-btn"]').exists()).toBe(true)
  })

  it('emits logout when logout button clicked', async () => {
    const auth = useAuthStore()
    auth.register('alice', '123456')
    const wrapper = mount(AppHeader)
    await wrapper.find('[data-testid="logout-btn"]').trigger('click')
    expect(wrapper.emitted('logout')).toBeTruthy()
  })
})
