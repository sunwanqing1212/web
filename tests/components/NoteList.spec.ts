import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { setActivePinia, createPinia } from 'pinia'
import NoteList from '../../src/components/NoteList.vue'
import { useNotesStore } from '../../src/stores/notes'
import { useAuthStore } from '../../src/stores/auth'

describe('NoteList', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  function login() {
    const auth = useAuthStore()
    auth.register('alice', '123456')
  }

  it('renders empty state when no notes', () => {
    const wrapper = mount(NoteList)
    expect(wrapper.text()).toContain('暂无笔记')
  })

  it('renders notes from store', async () => {
    login()
    const store = useNotesStore()
    store.addNote('Note one')
    store.addNote('Note two')
    const wrapper = mount(NoteList)
    expect(wrapper.text()).toContain('Note one')
    expect(wrapper.text()).toContain('Note two')
  })

  it('shows only favorites when favorites filter active', async () => {
    login()
    const store = useNotesStore()
    store.addNote('Regular')
    store.addNote('Loved')
    const lovedId = store.notes.find((n) => n.content === 'Loved')!.id
    store.toggleFavorite(lovedId)
    const wrapper = mount(NoteList)
    await wrapper.find('[data-testid="filter-favorites"]').trigger('click')
    expect(wrapper.text()).toContain('Loved')
    expect(wrapper.text()).not.toContain('Regular')
  })
})
