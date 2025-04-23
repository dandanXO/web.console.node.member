<script setup lang="ts">
import { onMounted, watch, onBeforeUnmount } from 'vue'

import { useGameStore, useSocketStore, usePlayStore } from '@/stores'
import { useIsMobile } from '@/composables/useIsMobile'
import { PCLayout } from '@/layouts'
import { setRootFontSize } from '@/utils/viewport'
import { MobileLayout } from '@/layouts'

const gameStore = useGameStore()
const playStore = usePlayStore()
const socketStore = useSocketStore()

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
  playStore.bindEvents()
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
      <MobileLayout />
    </template>
  </div>
</template>

<style lang="scss" scoped></style>
