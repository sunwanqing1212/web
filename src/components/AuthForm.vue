<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAuthStore } from '../stores/auth'

const emit = defineEmits<{ success: [] }>()
const auth = useAuthStore()

const username = ref('')
const password = ref('')
const error = ref('')

const canSubmit = computed(() => username.value.trim() && password.value.length >= 6)

function submit() {
  error.value = ''
  try {
    const existing = auth.users.find((u) => u.username === username.value.trim())
    if (existing) {
      auth.login(username.value.trim(), password.value)
    } else {
      auth.register(username.value.trim(), password.value)
    }
    emit('success')
    username.value = ''
    password.value = ''
  } catch (e) {
    error.value = e instanceof Error ? e.message : '操作失败'
  }
}
</script>

<template>
  <form class="auth-form" @submit.prevent="submit">
    <h2>欢迎</h2>
    <p class="hint">新用户自动注册，老用户自动登录</p>
    <input
      v-model="username"
      type="text"
      placeholder="用户名"
      aria-label="用户名"
    />
    <input
      v-model="password"
      type="password"
      placeholder="密码（至少6位）"
      aria-label="密码"
    />
    <p v-if="error" class="error">{{ error }}</p>
    <button type="submit" :disabled="!canSubmit">进入随心记</button>
  </form>
</template>

<style scoped>
.auth-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 360px;
  margin: 60px auto;
  padding: 24px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

h2 {
  margin: 0;
  text-align: center;
  color: #ff2442;
}

.hint {
  margin: 0 0 8px;
  text-align: center;
  color: #999;
  font-size: 13px;
}

input {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 15px;
}

.error {
  color: #ff2442;
  font-size: 13px;
  margin: 0;
}

button {
  padding: 10px;
  border: none;
  border-radius: 20px;
  background: #ff2442;
  color: #fff;
  font-size: 15px;
  cursor: pointer;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
