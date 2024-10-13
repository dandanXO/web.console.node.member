<script setup lang="ts"></script>

<template>
  <div class="mobile-lobby-banner flex w-full flex-col items-center justify-start">
    <div
      class="banner-img h-[130px] w-full bg-[url('@/assets/images/mobile-lobby/mobile-lobby-banner.png')] bg-cover bg-center"
    ></div>
    <!-- TODO: 全部玩法 -->
    <div class="flex h-[56px] w-full items-center justify-start pl-5 text-main-400">全部玩法</div>
  </div>
</template>

<style lang="scss" scoped>
.mobile-lobby-banner {
  background: var(
    --gd-tabMenu,
    linear-gradient(180deg, #7d7d7d 0%, #5d5d5d 5%, #212121 96%, #747474 100%)
  );
}

.banner-play-bar {
  width: 100%;
  height: 56px;
}
</style>
