<script setup lang="ts">
import { onMounted } from 'vue'

import TopNav from '@/components/TopNav'
import BaseFooter from '@/components/BaseFooter'
import {
  useGameStore,
  // useSiteSettingsStore
} from '@/stores'

const gameStore = useGameStore()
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
    <RouterView />
    <BaseFooter v-show="!$route.meta.hideFooter" />
  </div>
</template>
