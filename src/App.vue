<script setup lang="ts">
import { onMounted } from 'vue'

import TopNav from '@/components/TopNav'
import BaseFooter from '@/components/BaseFooter'
import LoadingBlock from '@/components/LoadingBlock'
import {
  useSocketStore,
  useGameStore,
  // useSiteSettingsStore
} from '@/stores'
import { useIsMobile } from '@/composables/useIsMobile'

const socketStore = useSocketStore()
const gameStore = useGameStore()
// const { initSiteSettings } = useSiteSettingsStore()

const { isMobile } = useIsMobile()

onMounted(() => {
  gameStore.bindEvents()

  // FIXME: reenable when API is ready
  // initSiteSettings()
})
</script>

<template>
  <div class="flex h-screen w-full flex-col">
    <template v-if="!isMobile">
      <TopNav v-show="!$route.meta.hideNavbar" />
      <!-- NOTE: Show LoadingBlock while ws not connected yet -->
      <template v-if="!$route.meta.hideNavbar && !socketStore.isConnected">
        <LoadingBlock />
      </template>
      <template v-else>
        <RouterView name="pc" />
      </template>

      <BaseFooter v-show="!$route.meta.hideFooter" />
    </template>

    <template v-else>
      <RouterView name="mobile" />
    </template>
  </div>
</template>
