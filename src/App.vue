<script setup lang="ts">
import { useAuthStore } from './stores/auth'
import AppHeader from './components/AppHeader.vue'
import AuthForm from './components/AuthForm.vue'
import NoteForm from './components/NoteForm.vue'
import NoteList from './components/NoteList.vue'

const auth = useAuthStore()

function logout() {
  auth.logout()
}
</script>

<template>
  <div class="app">
    <AppHeader @logout="logout" />
    <main v-if="auth.currentUser">
      <NoteForm />
      <NoteList />
    </main>
    <AuthForm v-else @success="() => {}" />
  </div>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  background-image: url('/DSC00692.JPG');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  background-repeat: no-repeat;
}

.app {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}
</style>
