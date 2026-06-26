<script setup lang="ts">
import { ref } from 'vue'
import { useNotesStore, type FilterType } from '../stores/notes'
import NoteItem from './NoteItem.vue'
import NoteFilter from './NoteFilter.vue'

const store = useNotesStore()
const filter = ref<FilterType>('all')
</script>

<template>
  <div class="note-list">
    <NoteFilter v-model="filter" />
    <p v-if="store.filteredNotes(filter).length === 0" class="empty">暂无笔记</p>
    <NoteItem
      v-for="note in store.filteredNotes(filter)"
      :key="note.id"
      :note="note"
    />
  </div>
</template>

<style scoped>
.note-list {
  margin-top: 20px;
}

.empty {
  text-align: center;
  color: #999;
  padding: 40px 0;
}
</style>
