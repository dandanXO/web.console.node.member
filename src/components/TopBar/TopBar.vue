<script setup lang="ts">
import { RouterLink } from 'vue-router'

import { useAuthStore } from '@/stores'

const authStore = useAuthStore()

const handleLogout = () => {
  authStore.logout()
}

const handleLogin = () => {
  authStore.login()
}
</script>

<template>
  <div class="container">
    <RouterLink to="/" class="logo">Logo</RouterLink>

    <template v-if="authStore.authInfo">
      <RouterLink to="/profile">Profile</RouterLink>
      <button @click="handleLogout">Logout</button>
    </template>
    <template v-else>
      <button @click="handleLogin">Login</button>
    </template>
  </div>
</template>

<style scoped>
/* TODO: Remove unnecessary classes after introducing Tailwind */
.container {
  width: 100vw;
  display: flex;
  justify-content: flex-end;
  background-color: blue;
}

.logo {
  margin-right: auto;
}
</style>
