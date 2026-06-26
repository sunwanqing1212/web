import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import NoteFilter from '../../src/components/NoteFilter.vue'

describe('NoteFilter', () => {
  it('renders all and favorites tabs', () => {
    const wrapper = mount(NoteFilter, { props: { modelValue: 'all' } })
    expect(wrapper.text()).toContain('全部')
    expect(wrapper.text()).toContain('收藏')
  })

  it('emits update:modelValue when favorites tab clicked', async () => {
    const wrapper = mount(NoteFilter, { props: { modelValue: 'all' } })
    await wrapper.find('[data-testid="filter-favorites"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['favorites'])
  })
})
