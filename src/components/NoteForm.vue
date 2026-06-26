<script setup lang="ts">
import { ref, computed } from 'vue'
import { useNotesStore } from '../stores/notes'
import { useAuthStore } from '../stores/auth'

const store = useNotesStore()
const auth = useAuthStore()
const content = ref('')

const canSubmit = computed(() => content.value.trim().length > 0)

function submit() {
  if (!content.value.trim()) return
  store.addNote(content.value)
  content.value = ''
}
</script>

<template>
  <div class="note-form">
    <form v-if="auth.currentUser" @submit.prevent="submit">
      <textarea
        v-model="content"
        rows="4"
        placeholder="分享你的随心记..."
        aria-label="笔记内容"
      ></textarea>
      <button type="submit" :disabled="!canSubmit">发布</button>
    </form>
    <p v-else class="login-hint">登录后发布你的随心记</p>
  </div>
</template>

<style scoped>
.note-form {
  margin-bottom: 20px;
}

form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

textarea {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
  resize: vertical;
  font-size: 16px;
}

button {
  align-self: flex-end;
  padding: 8px 20px;
  border: none;
  border-radius: 20px;
  background: #ff2442;
  color: #fff;
  font-size: 14px;
  cursor: pointer;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.login-hint {
  text-align: center;
  color: #999;
  padding: 30px 0;
}
</style>
