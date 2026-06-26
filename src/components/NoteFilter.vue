<script setup lang="ts">
import type { FilterType } from '../stores/notes'

defineProps<{ modelValue: FilterType }>()
const emit = defineEmits<{ 'update:modelValue': [value: FilterType] }>()

function setFilter(value: FilterType) {
  emit('update:modelValue', value)
}
</script>

<template>
  <div class="note-filter">
    <button
      data-testid="filter-all"
      :class="{ active: modelValue === 'all' }"
      @click="setFilter('all')"
    >
      全部
    </button>
    <button
      data-testid="filter-favorites"
      :class="{ active: modelValue === 'favorites' }"
      @click="setFilter('favorites')"
    >
      收藏
    </button>
  </div>
</template>

<style scoped>
.note-filter {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

button {
  padding: 6px 16px;
  border: 1px solid #ddd;
  border-radius: 16px;
  background: #fff;
  cursor: pointer;
}

button.active {
  background: #ff2442;
  color: #fff;
  border-color: #ff2442;
}
</style>
