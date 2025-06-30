<script setup lang="ts">
import { onMounted, watch, onBeforeUnmount } from 'vue'

import { useGameStore, useSocketStore, usePlayStore, useOrderStore, useBetStore } from '@/stores'
import { useIsMobile } from '@/composables/useIsMobile'
import { PCLayout } from '@/layouts'
import { setRootFontSize } from '@/utils/viewport'
import { MobileLayout } from '@/layouts'

const gameStore = useGameStore()
const playStore = usePlayStore()
const orderStore = useOrderStore()
const betStore = useBetStore()
const socketStore = useSocketStore()

const { isMobile } = useIsMobile()

watch(isMobile, (newValue) => {
  // FIXME: Trigger build (remove this line later)
  if (newValue) {
    setRootFontSize()
  } else {
    document.documentElement.style.fontSize = ''
  }
})

const bindEvents = () => {
  gameStore.bindEvents()
  playStore.bindEvents()
  orderStore.bindEvents()
  betStore.bindEvents()
}

onMounted(() => {
  bindEvents()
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
