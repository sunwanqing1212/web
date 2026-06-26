import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useAuthStore } from '../../src/stores/auth'

describe('auth store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('starts with no current user', () => {
    const store = useAuthStore()
    expect(store.currentUser).toBeNull()
  })

  it('registers a new user', () => {
    const store = useAuthStore()
    const user = store.register('alice', '123456')
    expect(user.username).toBe('alice')
    expect(store.users).toHaveLength(1)
    expect(store.currentUser).toEqual(user)
  })

  it('does not register duplicate username', () => {
    const store = useAuthStore()
    store.register('alice', '123456')
    expect(() => store.register('alice', 'abcdef')).toThrow('用户名已存在')
    expect(store.users).toHaveLength(1)
  })

  it('logs in an existing user', () => {
    const store = useAuthStore()
    store.register('alice', '123456')
    store.logout()
    const user = store.login('alice', '123456')
    expect(user.username).toBe('alice')
    expect(store.currentUser?.username).toBe('alice')
  })

  it('throws on bad login credentials', () => {
    const store = useAuthStore()
    store.register('alice', '123456')
    store.logout()
    expect(() => store.login('alice', 'wrong')).toThrow('用户名或密码错误')
    expect(() => store.login('bob', '123456')).toThrow('用户名或密码错误')
  })

  it('logs out', () => {
    const store = useAuthStore()
    store.register('alice', '123456')
    store.logout()
    expect(store.currentUser).toBeNull()
  })

  it('loads current user from localStorage on init', () => {
    const store = useAuthStore()
    const user = store.register('alice', '123456')
    const freshStore = useAuthStore()
    expect(freshStore.currentUser).toEqual(user)
  })
})
