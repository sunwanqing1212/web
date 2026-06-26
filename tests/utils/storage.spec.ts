import { describe, it, expect, beforeEach } from 'vitest'
import { getStorageItem, setStorageItem } from '../../src/utils/storage'

const KEY = 'test-key'

describe('storage utils', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('returns null for missing key', () => {
    expect(getStorageItem(KEY)).toBeNull()
  })

  it('stores and retrieves an object', () => {
    const value = { notes: [{ id: '1', content: 'hi' }] }
    setStorageItem(KEY, value)
    expect(getStorageItem(KEY)).toEqual(value)
  })

  it('handles invalid JSON gracefully', () => {
    localStorage.setItem(KEY, 'not-json')
    expect(getStorageItem(KEY)).toBeNull()
  })
})
