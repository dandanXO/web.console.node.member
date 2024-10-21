<script setup lang="ts">
import MobileLobbyBanner from './MobileLobbyBanner.vue'
import MobileGameList from './MobileGameList.vue'
import MobileTopNav from '@/components/MobileTopNav/MobileTopNav.vue'
</script>

<template>
  <div class="lobby-bg flex min-h-screen w-full flex-1 flex-col items-center pb-[100px]">
    <div class="overlay" />
    <MobileTopNav v-show="!$route.meta.hideNavbar" />
    <MobileLobbyBanner />
    <MobileGameList />
  </div>
</template>

<style scoped>
.lobby-bg {
  position: relative;
  background-image: url('@/assets/images/mobile/mobile-lobby-bg.jpeg');
  background-size: cover;
  background-position: center;
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.65);
  z-index: 1;
}

.lobby-bg > *:not(.overlay) {
  position: relative;
  z-index: 2;
}
</style>
