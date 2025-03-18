<script setup lang="ts">
import { onMounted, watch, onBeforeUnmount } from 'vue'

import {
  useGameStore,
  useSocketStore,
  // useSiteSettingsStore
} from '@/stores'
import { useIsMobile } from '@/composables/useIsMobile'
import { PCLayout } from '@/layouts'
import { setRootFontSize } from '@/utils/viewport'
import { MobileLayout } from '@/layouts'

const gameStore = useGameStore()
const socketStore = useSocketStore()
// const { initSiteSettings } = useSiteSettingsStore()

const { isMobile } = useIsMobile()

watch(isMobile, (newValue) => {
  if (newValue) {
    setRootFontSize()
  } else {
    document.documentElement.style.fontSize = ''
  }
})

onMounted(() => {
  gameStore.bindEvents()

  // FIXME: reenable when API is ready
  // initSiteSettings()
})

onBeforeUnmount(() => {
  socketStore.disconnect()
})
</script>

<template>
  <div class="flex min-h-screen min-w-full flex-col">
    <template v-if="!isMobile">
      <PCLayout />
    </template>

    <template v-else>
      <!-- TODO: 實作 mobile 版 layout -->
      <MobileLayout />
    </template>
  </div>
</template>

<style lang="scss" scoped></style>
