import { defineStore } from 'pinia'
import { ref } from 'vue'
import { createUser, USERS_STORAGE_KEY, type User } from '../types/user'
import { getStorageItem, setStorageItem } from '../utils/storage'

const CURRENT_USER_KEY = 'sui-xin-ji-current-user'

export const useAuthStore = defineStore('auth', () => {
  const users = ref<User[]>(getStorageItem<User[]>(USERS_STORAGE_KEY) ?? [])
  const currentUser = ref<User | null>(getStorageItem<User>(CURRENT_USER_KEY))

  function saveUsers() {
    setStorageItem(USERS_STORAGE_KEY, users.value)
  }

  function saveCurrentUser() {
    if (currentUser.value) {
      setStorageItem(CURRENT_USER_KEY, currentUser.value)
    } else {
      localStorage.removeItem(CURRENT_USER_KEY)
    }
  }

  function register(username: string, password: string): User {
    const trimmed = username.trim()
    if (users.value.some((u) => u.username === trimmed)) {
      throw new Error('用户名已存在')
    }
    const user = createUser(trimmed, password)
    users.value.push(user)
    currentUser.value = user
    saveUsers()
    saveCurrentUser()
    return user
  }

  function login(username: string, password: string): User {
    const user = users.value.find(
      (u) => u.username === username.trim() && u.password === password
    )
    if (!user) {
      throw new Error('用户名或密码错误')
    }
    currentUser.value = user
    saveCurrentUser()
    return user
  }

  function logout() {
    currentUser.value = null
    saveCurrentUser()
  }

  return { users, currentUser, register, login, logout }
})
