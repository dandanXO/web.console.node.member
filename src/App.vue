<script setup lang="ts">
import { onMounted } from 'vue'

import {
  useGameStore,
  // useSiteSettingsStore
} from '@/stores'
import { useIsMobile } from '@/composables/useIsMobile'
import { PCLayout } from '@/layouts'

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
      <PCLayout />
    </template>

    <template v-else>
      <!-- TODO: 實作 mobile 版 layout -->
      <RouterView name="mobile" />
    </template>
  </div>
</template>
