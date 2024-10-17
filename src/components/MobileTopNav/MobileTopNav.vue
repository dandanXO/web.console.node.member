<script setup lang="ts">
import { ref } from 'vue'
import { Vue3Marquee } from 'vue3-marquee'
const announcementText = ref(
  '樂刮尋寶接鈔趣！刮刮樂「海底大尋寶」頭獎300萬元、「鈔票滿天飛」頭獎200萬元',
)
</script>

<template>
  <div>
    <div
      class="mobile-top-bg flex h-[44px] items-center justify-center text-lg font-bold text-main-700"
    >
      <div class="flex-1"></div>
      <div class="flex-1">
        <img src="@/assets/images/logo-brand.svg" class="mx-auto" />
      </div>

      <label for="super-lottery-drawer" class="flex-1">
        <img
          src="@/assets/images/mobile/mobile-menu.svg"
          class="label drawer-button ml-auto cursor-pointer"
        />
      </label>
    </div>
    <Vue3Marquee>
      <div
        class="mr-auto flex w-full items-center justify-end gap-4 bg-main-900 px-6 py-1 text-[14px] font-[500] text-white"
      >
        {{ $t('topNav.announcements') }} ｜ {{ announcementText }}
      </div>
    </Vue3Marquee>
  </div>
</template>

<style lang="scss" scoped>
.mobile-top-bg {
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.2) 100%),
    linear-gradient(0deg, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.1) 100%), var(--body, #2e2e2e);
}
</style>
