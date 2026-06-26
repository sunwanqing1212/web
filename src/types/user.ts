export const USERS_STORAGE_KEY = 'sui-xin-ji-users'

export interface User {
  id: string
  username: string
  password: string
}

export function createUser(username: string, password: string): User {
  return {
    id: crypto.randomUUID(),
    username: username.trim(),
    password
  }
}
