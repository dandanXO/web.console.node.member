<script setup lang="ts">
import { ref } from 'vue'

import { useAuthStore } from '@/stores'

const authStore = useAuthStore()
const announcementText = ref(
  '樂刮尋寶接鈔趣！刮刮樂「海底大尋寶」頭獎300萬元、「鈔票滿天飛」頭獎200萬元',
)
const currentTime = ref('2024-03-03 20:09:33')

const handleLogout = () => {
  authStore.logout()
}
</script>

<template>
  <div
    class="flex w-full items-center justify-end gap-4 bg-main-900 px-6 py-1 text-[14px] text-white"
  >
    <!-- TODO: Fetch marquee content from API -->
    <div class="mr-auto font-[500]">{{ $t('topNav.announcements') }} ｜ {{ announcementText }}</div>

    <!-- TODO: Fetch host UTC and transfer from local Date -->
    <div class="flex items-center gap-1">
      <img src="/src/assets/images/clock-icon.svg" alt="Clock" />
      <div class="font-[500]">
        {{ currentTime }}
      </div>
    </div>

    <!-- TODO: Need locale API, use user-settings store for local storage base info -->
    <button>
      <img
        class="border-color-white min-h-[20px] min-w-[20px] rounded-full border border-opacity-70"
        src="/src/assets/images/tw-icon.svg"
        alt="Taiwan"
      />
    </button>

    <!-- TODO: Mobile mode -->
    <button>
      <img
        class="min-h-[20px] min-w-[20px]"
        src="/src/assets/images/mobile-icon.svg"
        alt="Mobile"
      />
    </button>

    <!-- TODO: Button CSS -->
    <button class="flex items-center gap-1" @click="handleLogout">
      <img src="/src/assets/images/logout-icon.svg" alt="Logout" />
      <div class="font-[500]">
        {{ $t('topNav.logout') }}
      </div>
    </button>
  </div>
</template>
