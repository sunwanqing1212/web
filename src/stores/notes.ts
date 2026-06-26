import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { createNote, type Note } from '../types/note'
import { getStorageItem, setStorageItem } from '../utils/storage'
import { useAuthStore } from './auth'

const STORAGE_KEY = 'sui-xin-ji-notes'
export type FilterType = 'all' | 'favorites'

export const useNotesStore = defineStore('notes', () => {
  const notes = ref<Note[]>(getStorageItem<Note[]>(STORAGE_KEY) ?? [])

  function save() {
    setStorageItem(STORAGE_KEY, notes.value)
  }

  function addNote(content: string) {
    const auth = useAuthStore()
    if (!auth.currentUser) {
      throw new Error('请先登录')
    }
    const note = createNote(content, auth.currentUser)
    notes.value.unshift(note)
    save()
  }

  function toggleLike(id: string) {
    const note = notes.value.find((n) => n.id === id)
    if (note) {
      note.likes = note.likes > 0 ? 0 : 1
      save()
    }
  }

  function toggleFavorite(id: string) {
    const note = notes.value.find((n) => n.id === id)
    if (note) {
      note.isFavorite = !note.isFavorite
      save()
    }
  }

  const filteredNotes = computed(() => (filter: FilterType) => {
    if (filter === 'favorites') {
      return notes.value.filter((n) => n.isFavorite)
    }
    return notes.value
  })

  return { notes, addNote, toggleLike, toggleFavorite, filteredNotes }
})
