<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="container">
    <h1>Landing Page</h1>
    <nav>
      <RouterLink to="/game-1">Game 1</RouterLink>
      <RouterLink to="/game-2">Game 2</RouterLink>
      <RouterLink to="/game-3">Game 3</RouterLink>
    </nav>
  </div>
</template>

<style scoped>
/* TODO: Remove unnecessary styles after introducing Tailwind */
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
}

h1 {
  text-align: center;
}

nav {
  display: flex;
}

nav a.router-link-exact-active {
  color: lightgreen;
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid grey;
}

nav a:first-of-type {
  border: 0;
}
</style>
