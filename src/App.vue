<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'

import NavBar from '@/components/NavBar'
import BaseFooter from '@/components/BaseFooter'
import { useGameStore, useConnectionStore } from '@/stores'
import { socket } from '@/helpers/socket'

const gameStore = useGameStore()
const connectionStore = useConnectionStore()

const bindStoresSocketEvents = () => {
  gameStore.bindEvents()
  connectionStore.bindEvents()
}

onMounted(() => {
  // remove any existing listeners (after a hot module replacement)
  socket.off()

  bindStoresSocketEvents()
})
</script>

<template>
  <!-- TODO: Implement dynamic theme -->
  <div data-theme="light">
    <NavBar v-if="!$route.meta.hideNavbar" />
    <RouterView />
    <BaseFooter v-if="!$route.meta.hideFooter" />
  </div>
</template>
