<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import dayjs from 'dayjs'
import { useRoute, useRouter } from 'vue-router'

import { useAuthStore, useGameStore } from '@/stores'
import SwitchLang from '@/assets/images/mobile/switch-lang.svg'
import SwitchMobile from '@/assets/images/mobile/switch-mobile.svg'
import Logout from '@/assets/images/mobile/mobile-logout.svg'

const authStore = useAuthStore()
const gameStore = useGameStore()
const route = useRoute()
const router = useRouter()
const currentTime = ref('')
const totalAllowance = ref(1000000)
const usedTotalAllowance = ref(2650)
let timer: number
const currentRouteName = ref('')

const updateTime = () => {
  currentTime.value = dayjs().format('YYYY-MM-DD HH:mm:ss')
}

const hideDrawer = () => {
  const drawerCheckbox = document.getElementById('super-lottery-drawer') as HTMLInputElement
  if (drawerCheckbox) {
    drawerCheckbox.checked = false
  }
}

const handleLogout = () => {
  hideDrawer()
  authStore.logout()
}

const handleClickMenu = (item: MenuItem) => {
  if (item.routeName) {
    router.push({ name: item.routeName, params: item.params })
  }
  hideDrawer()
}

interface MenuItem {
  text: string
  icon?: string
  routeName?: string
  params?: Record<string, string>
  onClick?: (item: MenuItem) => void
}

const lobbyMenuItems: MenuItem[] = [
  { text: 'gameNav.gameResults', onClick: handleClickMenu, routeName: 'lobby-game-results' },
  { text: 'lobbyNav.reports', onClick: handleClickMenu },
  // {
  //   text: 'lobbyNav.gameOrders',
  //   routeName: 'game-orders',
  //   params: { gameId: gameStore.currentGameId },
  //   onClick: handleClickMenu,
  // },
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
  {
    text: 'gameNav.gameResults',
    routeName: 'game-results',
    params: { gameId: gameStore.currentGameId },
    onClick: handleClickMenu,
  },
  {
    text: 'gameNav.gameOrders',
    routeName: 'game-orders',
    params: { gameId: gameStore.currentGameId },
    onClick: handleClickMenu,
  },
  { text: 'gameNav.reports', onClick: handleClickMenu },
  { text: 'gameNav.ledger', onClick: handleClickMenu },
  { text: 'gameNav.gameReportConnect', onClick: handleClickMenu },
  { text: 'gameNav.logout', onClick: handleLogout },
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
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<template>
  <div class="drawer-side z-20 font-noto-sans-tc">
    <label for="super-lottery-drawer" aria-label="close sidebar" class="drawer-overlay"></label>
    <div class="menu min-h-full w-[67%] min-w-[250px] bg-[#494949] p-0 text-base-content">
      <div class="flex items-center justify-center py-[10px] text-[#D2D2D2]">
        <img src="@/assets/images/mobile/clock.svg" class="mr-2 h-4 w-4" />
        <span class="text-[14px] font-semibold text-[#D2D2D2]">{{ currentTime }}</span>
      </div>

      <div
        v-if="authStore.userInfo"
        class="flex flex-col items-center border-b border-b-[#646464] bg-bw-800 px-[15px] py-[10px]"
      >
        <div class="mb-[8px] flex w-full items-center justify-center">
          <img
            src="@/assets/images/mobile/avatar.svg"
            class="bg-neutral-focus h-[60px] w-[60px] rounded-full text-neutral-content"
          />
        </div>
        <div class="mb-[10px] h-[40px]">
          <div class="mt-2 text-sm font-bold text-main-400">{{ authStore.userInfo.username }}</div>
          <div class="text-sm text-[#D2D2D2]">[{{ authStore.userInfo.name }}]</div>
        </div>

        <div class="mt-2 flex w-full text-sm">
          <span class="text-[#D2D2D2]">{{ $t('lobbyNav.gameAllowance') }}</span>

          <div class="ml-auto">
            <span class="font-semibold text-main-400">{{ usedTotalAllowance }}</span>
            <span class="mx-2 text-[#83B4FF]">/</span>
            <span class="mr-auto font-semibold text-[#83B4FF]">{{ totalAllowance }}</span>
          </div>
        </div>
      </div>

      <ul
        class="text-md text-white [&>li]:mt-0 [&>li]:flex [&>li]:flex-row [&>li]:items-center [&>li]:justify-start [&>li]:border-b [&>li]:border-b-[#383838] [&>li]:px-[8px] [&>li]:pl-[20px] [&>li]:font-semibold"
      >
        <template v-if="currentRouteName?.includes('lobby')">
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
