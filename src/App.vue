<script setup lang="ts">
import { RouterView } from 'vue-router'

import TopBar from '@/components/TopBar'
import BaseFooter from '@/components/BaseFooter'

// TODO: Call init func in auth store
</script>

<template>
  <TopBar />
  <RouterView />
  <BaseFooter />
</template>

<style>
#app {
  display: flex;
  flex-direction: column;
  font-weight: normal;
  min-height: 100vh;
}

a,
.green {
  text-decoration: none;
  color: hsla(160, 100%, 37%, 1);
  transition: 0.4s;
  padding: 3px;
}

a:hover {
  background-color: hsla(160, 100%, 37%, 0.2);
}
</style>
