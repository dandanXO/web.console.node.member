<script setup lang="ts">
import { onMounted } from 'vue'

import TopNav from '@/components/TopNav'
import BaseFooter from '@/components/BaseFooter'
import LoadingBlock from '@/components/LoadingBlock'
import {
  useGameStore,
  useSocketStore,
  // useSiteSettingsStore
} from '@/stores'

const gameStore = useGameStore()
const socketStore = useSocketStore()
// const { initSiteSettings } = useSiteSettingsStore()

const bindStoresSocketEvents = () => {
  gameStore.bindEvents()
}

onMounted(() => {
  bindStoresSocketEvents()

  // FIXME: reenable when API is ready
  // initSiteSettings()
})
</script>

<template>
  <div class="flex h-screen w-full flex-col">
    <TopNav v-show="!$route.meta.hideNavbar" />
    <!-- NOTE: Show LoadingBlock while ws not connected yet -->
    <template v-if="!$route.meta.hideNavbar && !socketStore.isConnected">
      <LoadingBlock />
    </template>
    <template v-else>
      <RouterView />
    </template>

    <BaseFooter v-show="!$route.meta.hideFooter" />
  </div>
</template>
