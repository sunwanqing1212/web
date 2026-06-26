<script setup lang="ts">
import type { Note } from '../types/note'
import { useNotesStore } from '../stores/notes'

const props = defineProps<{ note: Note }>()
const store = useNotesStore()

function toggleLike() {
  store.toggleLike(props.note.id)
}

function toggleFavorite() {
  store.toggleFavorite(props.note.id)
}
</script>

<template>
  <article class="note-item">
    <p class="content">{{ note.content }}</p>
    <div class="meta">
      <span class="author">@{{ note.authorName }}</span>
      <time>{{ new Date(note.createdAt).toLocaleString('zh-CN') }}</time>
    </div>
    <div class="actions">
      <button
        data-testid="like-btn"
        :class="{ liked: note.likes > 0 }"
        @click="toggleLike"
      >
        ❤️ {{ note.likes }}
      </button>
      <button
        data-testid="favorite-btn"
        :class="{ favorited: note.isFavorite }"
        @click="toggleFavorite"
      >
        {{ note.isFavorite ? '⭐ 已收藏' : '☆ 收藏' }}
      </button>
    </div>
  </article>
</template>

<style scoped>
.note-item {
  border: 1px solid #eee;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  background: #fff;
}

.content {
  margin: 0 0 10px;
  line-height: 1.5;
}

.meta {
  display: flex;
  gap: 12px;
  margin-bottom: 10px;
  font-size: 12px;
  color: #999;
}

.author {
  color: #ff2442;
  font-weight: 500;
}

.actions {
  display: flex;
  gap: 12px;
}

button {
  background: #f5f5f5;
  border: none;
  border-radius: 16px;
  padding: 6px 12px;
  cursor: pointer;
  font-size: 14px;
}

button.liked {
  color: #ff2442;
  background: #ffe6ea;
}

button.favorited {
  color: #ff9800;
  background: #fff3e0;
}
</style>
