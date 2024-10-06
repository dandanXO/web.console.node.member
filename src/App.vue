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

const setRootFontSize = () => {
  /* 手機版字體大小在375px下 default 16px */
  const width = document.documentElement.clientWidth
  const fontSize = (width / 375) * 16
  document.documentElement.style.fontSize = `${fontSize}px`
}

onMounted(() => {
  gameStore.bindEvents()

  if (!isMobile) {
    setRootFontSize()
  }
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
      <RouterView name="mobile" class="mobile-layout" />
    </template>
  </div>
</template>

<style lang="scss" scoped></style>
