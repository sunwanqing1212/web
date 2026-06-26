import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { setActivePinia, createPinia } from 'pinia'
import NoteItem from '../../src/components/NoteItem.vue'
import { useNotesStore } from '../../src/stores/notes'
import { useAuthStore } from '../../src/stores/auth'

describe('NoteItem', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  function createNote() {
    const auth = useAuthStore()
    auth.register('alice', '123456')
    const store = useNotesStore()
    store.addNote('Test note')
    return store.notes[0]
  }

  it('renders note content and author', () => {
    const note = createNote()
    const wrapper = mount(NoteItem, { props: { note } })
    expect(wrapper.text()).toContain('Test note')
    expect(wrapper.text()).toContain('alice')
  })

  it('toggles like when like button clicked', async () => {
    const note = createNote()
    const wrapper = mount(NoteItem, { props: { note } })
    await wrapper.find('[data-testid="like-btn"]').trigger('click')
    expect(useNotesStore().notes[0].likes).toBe(1)
    expect(wrapper.text()).toContain('1')
  })

  it('toggles favorite when favorite button clicked', async () => {
    const note = createNote()
    const wrapper = mount(NoteItem, { props: { note } })
    await wrapper.find('[data-testid="favorite-btn"]').trigger('click')
    expect(useNotesStore().notes[0].isFavorite).toBe(true)
  })
})
