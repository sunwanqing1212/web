import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useNotesStore } from '../../src/stores/notes'
import { useAuthStore } from '../../src/stores/auth'

const STORAGE_KEY = 'sui-xin-ji-notes'

describe('notes store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    const auth = useAuthStore()
    auth.register('alice', '123456')
  })

  it('starts with empty notes', () => {
    const store = useNotesStore()
    expect(store.notes).toEqual([])
  })

  it('adds a note with author', () => {
    const store = useNotesStore()
    store.addNote('First note')
    expect(store.notes).toHaveLength(1)
    expect(store.notes[0].content).toBe('First note')
    expect(store.notes[0].authorName).toBe('alice')
  })

  it('throws when adding a note without login', () => {
    const auth = useAuthStore()
    auth.logout()
    const store = useNotesStore()
    expect(() => store.addNote('No user')).toThrow('请先登录')
  })

  it('persists notes to localStorage', () => {
    const store = useNotesStore()
    store.addNote('Persist me')
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    expect(stored).toHaveLength(1)
    expect(stored[0].content).toBe('Persist me')
  })

  it('loads persisted notes on init', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([
      { id: 'x', content: 'Loaded', likes: 2, isFavorite: true, createdAt: 1, authorId: 'u1', authorName: 'bob' }
    ]))
    const store = useNotesStore()
    expect(store.notes).toHaveLength(1)
    expect(store.notes[0].content).toBe('Loaded')
  })

  it('toggles like count', () => {
    const store = useNotesStore()
    store.addNote('Like me')
    const id = store.notes[0].id
    store.toggleLike(id)
    expect(store.notes[0].likes).toBe(1)
    store.toggleLike(id)
    expect(store.notes[0].likes).toBe(0)
  })

  it('toggles favorite status', () => {
    const store = useNotesStore()
    store.addNote('Favorite me')
    const id = store.notes[0].id
    store.toggleFavorite(id)
    expect(store.notes[0].isFavorite).toBe(true)
    store.toggleFavorite(id)
    expect(store.notes[0].isFavorite).toBe(false)
  })

  it('returns only favorites when filter is favorites', () => {
    const store = useNotesStore()
    store.addNote('Regular')
    store.addNote('Loved')
    const lovedId = store.notes.find((n) => n.content === 'Loved')!.id
    store.toggleFavorite(lovedId)
    expect(store.filteredNotes('favorites')).toHaveLength(1)
    expect(store.filteredNotes('favorites')[0].content).toBe('Loved')
    expect(store.filteredNotes('all')).toHaveLength(2)
  })
})
