<script setup lang="ts">
import { useAuthStore } from '../stores/auth'

const emit = defineEmits<{ logout: [] }>()
const auth = useAuthStore()

function logout() {
  emit('logout')
}
</script>

<template>
  <header class="app-header">
    <div class="brand">
      <h1>随心记</h1>
      <p class="subtitle">记录生活点滴</p>
    </div>
    <div v-if="auth.currentUser" class="user">
      <span class="username">{{ auth.currentUser.username }}</span>
      <button data-testid="logout-btn" @click="logout">退出</button>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.brand {
  text-align: left;
}

h1 {
  margin: 0;
  color: #ff2442;
}

.subtitle {
  margin: 4px 0 0;
  color: #666;
}

.user {
  display: flex;
  align-items: center;
  gap: 10px;
}

.username {
  color: #333;
  font-weight: 500;
}

button {
  padding: 6px 14px;
  border: 1px solid #ddd;
  border-radius: 16px;
  background: #fff;
  cursor: pointer;
  font-size: 13px;
}
</style>
