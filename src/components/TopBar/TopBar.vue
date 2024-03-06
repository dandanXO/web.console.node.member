<script setup lang="ts">
import { RouterLink } from 'vue-router'

const handleLogout = () => {
  // TODO: Link up with auth store func
  console.log('Logout')
}
</script>

<template>
  <div class="container">
    <RouterLink to="/" class="logo">Logo</RouterLink>

    <RouterLink to="/profile">Profile</RouterLink>
    <button @click="handleLogout">Logout</button>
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
