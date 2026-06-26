import { describe, it, expect } from 'vitest'
import { createNote, type Note } from '../../src/types/note'
import { createUser } from '../../src/types/user'

describe('Note type', () => {
  it('creates a valid note object with author', () => {
    const user = createUser('alice', '123456')
    const note: Note = createNote('Hello 随心记', user)
    expect(note.id).toBeDefined()
    expect(note.content).toBe('Hello 随心记')
    expect(note.likes).toBe(0)
    expect(note.isFavorite).toBe(false)
    expect(typeof note.createdAt).toBe('number')
    expect(note.authorId).toBe(user.id)
    expect(note.authorName).toBe('alice')
  })
})
