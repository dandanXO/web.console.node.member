<script setup lang="ts">
import { onMounted, watch } from 'vue'

import {
  useGameStore,
  // useSiteSettingsStore
} from '@/stores'
import { useIsMobile } from '@/composables/useIsMobile'
import { PCLayout } from '@/layouts'
import { setRootFontSize } from '@/utils/viewport'
import { MobileLayout } from '@/layouts'

const gameStore = useGameStore()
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
</script>

<template>
  <div class="flex h-screen w-full flex-col" :class="{ 'h-auto': isMobile }">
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
