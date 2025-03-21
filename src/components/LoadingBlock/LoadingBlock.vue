<script setup lang="ts">
import { useIsMobile } from '@/composables/useIsMobile'

const { isMobile } = useIsMobile()
</script>
<template>
  <div
    class="h-full w-full flex-1 bg-[#e2e2e2] text-transparent"
    :class="isMobile ? 'mobile-lobby-bg min-h-screen' : 'lobby-bg'"
  ></div>
</template>
<style scoped>
.lobby-bg {
  background:
    linear-gradient(0deg, rgba(226, 226, 226, 0.75) 0%, rgba(226, 226, 226, 0.75) 100%),
    url('@/assets/images/lobby-bg.jpeg') lightgray 50% / cover no-repeat;
}

.mobile-lobby-bg {
  background-image: url('@/assets/images/mobile/mobile-lobby-bg.jpeg');
  background-size: cover;
  background-position: center;
}
</style>
