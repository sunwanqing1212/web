import { describe, it, expect } from 'vitest'
import { createUser, type User } from '../../src/types/user'

describe('User type', () => {
  it('creates a valid user', () => {
    const user: User = createUser('alice', '123456')
    expect(user.username).toBe('alice')
    expect(user.password).toBe('123456')
    expect(user.id).toBeDefined()
  })
})
