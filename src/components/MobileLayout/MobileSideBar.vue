<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import dayjs from 'dayjs'

import { useAuthStore } from '@/stores'

const authStore = useAuthStore()
const currentTime = ref('')
const totalAllowance = ref(1000000)
const usedTotalAllowance = ref(2650)
let timer: number

const updateTime = () => {
  currentTime.value = dayjs().format('YYYY-MM-DD HH:mm:ss')
}

const handleLogout = () => {
  authStore.logout()
}

onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<template>
  <div class="drawer-side z-20">
    <label for="super-lottery-drawer" aria-label="close sidebar" class="drawer-overlay"></label>
    <div class="menu min-h-full w-[70%] min-w-[250px] bg-[#494949] p-0 text-base-content">
      <div class="flex items-center justify-center py-[10px] text-[#D2D2D2]">
        <img src="@/assets/images/mobile-layout/clock.svg" class="mr-2 h-4 w-4" />
        <span class="text-[14px] text-[#D2D2D2]">{{ currentTime }}</span>
      </div>

      <div
        class="flex flex-col items-center border-b border-b-[#646464] bg-bw-800 px-[15px] py-[10px]"
      >
        <div class="avatar placeholder">
          <div class="bg-neutral-focus w-24 rounded-full text-neutral-content">
            <img src="@/assets/images/mobile-layout/avatar.svg" class="h-[60px] w-[60px]" />
          </div>
        </div>
        <div class="mt-2 text-xl font-bold text-main-400">{{ authStore.userInfo.username }}</div>
        <div class="text-sm text-[#D2D2D2]">[{{ authStore.userInfo.name }}]</div>
        <div class="mt-2 flex w-full text-sm">
          <span class="text-[#D2D2D2]">{{ $t('lobbyNav.gameAllowance') }}</span>

          <div class="ml-auto">
            <span class="text-main-400">{{ usedTotalAllowance }}</span>
            <span class="mx-2 text-[#83B4FF]">/</span>
            <span class="mr-auto text-[#83B4FF]">{{ totalAllowance }}</span>
          </div>
        </div>
      </div>

      <ul class="menu-list text-[1rem] text-white">
        <li>{{ $t('gameNav.gameResults') }}</li>
        <li>{{ $t('lobbyNav.reports') }}</li>
        <li>{{ $t('lobbyNav.ledger') }}</li>
        <li>{{ $t('lobbyNav.gameRules') }}</li>
        <li>{{ $t('lobbyNav.announcements') }}</li>
        <li>{{ $t('lobbyNav.personalInfo') }}</li>
        <li>
          <label for="super-lottery-drawer" aria-label="close sidebar">
            <img src="@/assets/images/mobile-layout/switch-lang.svg" class="h-5 w-5" />
            {{ $t('lobbyNav.switchLanguage') }}
          </label>
        </li>
        <li>
          <label for="super-lottery-drawer" aria-label="close sidebar">
            <img src="@/assets/images/mobile-layout/switch-mobile.svg" class="h-5 w-5" />
            {{ $t('lobbyNav.switchMobile') }}
          </label>
        </li>
        <li @click="handleLogout">
          <label for="super-lottery-drawer" aria-label="close sidebar">
            <img src="@/assets/images/mobile-layout/mobile-logout.svg" class="h-5 w-5" />
            {{ $t('topNav.logout') }}
          </label>
        </li>
      </ul>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.menu-list {
  li {
    border-bottom: 1px solid #383838;
    padding: 8px 20px;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    font-weight: 600;
    margin-top: 0px !important;
    label {
      width: 100%;
      padding: 0;
    }
    img {
      padding: 0;
      margin-right: 8px;
    }
  }
}
</style>
