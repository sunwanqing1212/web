import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { setActivePinia, createPinia } from 'pinia'
import NoteForm from '../../src/components/NoteForm.vue'
import { useNotesStore } from '../../src/stores/notes'
import { useAuthStore } from '../../src/stores/auth'

describe('NoteForm', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('shows login hint when not authenticated', () => {
    const wrapper = mount(NoteForm)
    expect(wrapper.text()).toContain('登录后发布')
    expect(wrapper.find('textarea').exists()).toBe(false)
  })

  it('renders textarea and submit button when logged in', () => {
    const auth = useAuthStore()
    auth.register('alice', '123456')
    const wrapper = mount(NoteForm)
    expect(wrapper.find('textarea').exists()).toBe(true)
    expect(wrapper.find('button[type="submit"]').exists()).toBe(true)
  })

  it('adds a note when form is submitted', async () => {
    const auth = useAuthStore()
    auth.register('alice', '123456')
    const wrapper = mount(NoteForm)
    const store = useNotesStore()
    const textarea = wrapper.find('textarea')
    await textarea.setValue('New note')
    await wrapper.find('form').trigger('submit')
    expect(store.notes).toHaveLength(1)
    expect(store.notes[0].content).toBe('New note')
    expect(store.notes[0].authorName).toBe('alice')
    expect(textarea.element.value).toBe('')
  })

  it('does not add empty notes', async () => {
    const auth = useAuthStore()
    auth.register('alice', '123456')
    const wrapper = mount(NoteForm)
    const store = useNotesStore()
    await wrapper.find('textarea').setValue('   ')
    await wrapper.find('form').trigger('submit')
    expect(store.notes).toHaveLength(0)
  })
})
