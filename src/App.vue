<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'

import NavBar from '@/components/NavBar'
import BaseFooter from '@/components/BaseFooter'
import { useGameStore, useConnectionStore, useSiteSettingsStore } from '@/stores'
import { socket } from '@/helpers/socket'

const gameStore = useGameStore()
const connectionStore = useConnectionStore()
const { initSiteSettings } = useSiteSettingsStore()

const bindStoresSocketEvents = () => {
  gameStore.bindEvents()
  connectionStore.bindEvents()
}

onMounted(() => {
  // remove any existing listeners (after a hot module replacement)
  socket.off()

  bindStoresSocketEvents()

  // FIXME: reenable when API is ready
  // initSiteSettings()
})
</script>

<template>
  <div class="flex min-h-screen w-screen flex-col">
    <NavBar v-if="!$route.meta.hideNavbar" />
    <RouterView />
    <BaseFooter v-if="!$route.meta.hideFooter" />
  </div>
</template>
