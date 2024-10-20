<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import dayjs from 'dayjs'
import { useRoute } from 'vue-router'

import { useAuthStore } from '@/stores'
import SwitchLang from '@/assets/images/mobile/switch-lang.svg'
import SwitchMobile from '@/assets/images/mobile/switch-mobile.svg'
import Logout from '@/assets/images/mobile/mobile-logout.svg'

const authStore = useAuthStore()
const route = useRoute()
const currentTime = ref('')
const totalAllowance = ref(1000000)
const usedTotalAllowance = ref(2650)
let timer: number
const currentRouteName = ref('')

const updateTime = () => {
  currentTime.value = dayjs().format('YYYY-MM-DD HH:mm:ss')
}

const handleLogout = () => {
  authStore.logout()
}

const handleClickMenu = (item: MenuItem) => {
  console.log(item)
  // ToDo: 跳轉至相關頁面
}

interface MenuItem {
  text: string
  icon?: string
  onClick?: (item: MenuItem) => void
}

const lobbyMenuItems: MenuItem[] = [
  { text: 'gameNav.gameResults', onClick: handleClickMenu },
  { text: 'lobbyNav.reports', onClick: handleClickMenu },
  { text: 'lobbyNav.ledger', onClick: handleClickMenu },
  { text: 'lobbyNav.gameRules', onClick: handleClickMenu },
  { text: 'lobbyNav.announcements', onClick: handleClickMenu },
  { text: 'lobbyNav.personalInfo', onClick: handleClickMenu },
  {
    text: 'lobbyNav.switchLanguage',
    icon: SwitchLang,
    onClick: handleClickMenu,
  },
  {
    text: 'lobbyNav.switchMobile',
    icon: SwitchMobile,
    onClick: handleClickMenu,
  },
  {
    text: 'topNav.logout',
    icon: Logout,
    onClick: handleLogout,
  },
]

const gameMenuItems: MenuItem[] = [
  { text: 'gameNav.announcementsHistory', onClick: handleClickMenu },
  { text: 'gameNav.contactUs', onClick: handleClickMenu },
  { text: 'gameNav.rules', onClick: handleClickMenu },
  { text: 'gameNav.currentSpanOrders', onClick: handleClickMenu },
  { text: 'gameNav.personalInfo', onClick: handleClickMenu },
  { text: 'gameNav.changePassword', onClick: handleClickMenu },
  { text: 'gameNav.gameResults', onClick: handleClickMenu },
  { text: 'gameNav.gameOrders', onClick: handleClickMenu },
  { text: 'gameNav.reports', onClick: handleClickMenu },
  { text: 'gameNav.ledger', onClick: handleClickMenu },
  { text: 'gameNav.gameReportConnect', onClick: handleClickMenu },
]

watch(
  route,
  () => {
    currentRouteName.value = route.name as string
  },
  {
    immediate: true,
  },
)

onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
  console.log(route.name)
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
        <img src="@/assets/images/mobile/clock.svg" class="mr-2 h-4 w-4" />
        <span class="text-[14px] text-[#D2D2D2]">{{ currentTime }}</span>
      </div>

      <div
        v-if="authStore.userInfo"
        class="flex flex-col items-center border-b border-b-[#646464] bg-bw-800 px-[15px] py-[10px]"
      >
        <div class="avatar placeholder">
          <div class="bg-neutral-focus w-24 rounded-full text-neutral-content">
            <img src="@/assets/images/mobile/avatar.svg" class="h-[60px] w-[60px]" />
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

      <ul
        class="text-[1rem] text-white [&>li]:mt-0 [&>li]:flex [&>li]:flex-row [&>li]:items-center [&>li]:justify-start [&>li]:border-b [&>li]:border-b-[#383838] [&>li]:px-5 [&>li]:py-2 [&>li]:font-semibold"
      >
        <template v-if="currentRouteName === 'lobby'">
          <li
            v-for="item in lobbyMenuItems"
            :key="item.text"
            @click="item.onClick && item.onClick(item)"
            class="h-[39px]"
          >
            <template v-if="item.icon">
              <label
                for="super-lottery-drawer"
                aria-label="close sidebar"
                class="flex w-full items-center p-0"
              >
                <img :src="item.icon" class="mr-2 h-5 w-5 p-0" />
                {{ $t(item.text) }}
              </label>
            </template>
            <template v-else>
              {{ $t(item.text) }}
            </template>
          </li>
        </template>
        <template v-else>
          <li
            v-for="item in gameMenuItems"
            :key="item.text"
            @click="item.onClick && item.onClick(item)"
            class="h-[39px]"
          >
            {{ $t(item.text) }}
          </li>
        </template>
      </ul>
    </div>
  </div>
</template>
