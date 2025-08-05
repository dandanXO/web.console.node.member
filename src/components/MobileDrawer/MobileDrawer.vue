<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, computed } from 'vue'
import dayjs from 'dayjs'
import { useRoute, useRouter } from 'vue-router'

import { useAuthStore, useGameStore } from '@/stores'
// import SwitchLang from '@/assets/images/mobile/switch-lang.svg'
// import SwitchMobile from '@/assets/images/mobile/switch-mobile.svg'
import Logout from '@/assets/images/mobile/mobile-logout.svg'
// import Lang from '@/assets/images/mobile/switch-lang.svg'
// import Mobile from '@/assets/images/mobile/switch-mobile.svg'
import { useI18n } from 'vue-i18n'
import { type NavbarSelectGameTypeId } from '@/types'

const { t } = useI18n()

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
  if (item.routeName === 'lobby-orders') {
    gameStore.navBarCurentSelectId = gameStore.navBarCurentSelectId
      ? gameStore.navBarCurentSelectId
      : (item.defaultParams?.gameId as NavbarSelectGameTypeId)
  } else if (item.routeName === 'lobby-game-results') {
    if (gameStore.navBarCurentSelectId === 'ALL') {
      gameStore.navBarCurentSelectId = 'LOTTOSIX'
    } else {
      gameStore.navBarCurentSelectId = gameStore.navBarCurentSelectId
        ? gameStore.navBarCurentSelectId
        : (item.defaultParams?.gameId as NavbarSelectGameTypeId)
    }
  }
  if (item.routeName) {
    router.push({ name: item.routeName, params: item.params })
    hideDrawer()
  }
}

interface MenuItem {
  text: string
  icon?: string
  routeName?: string
  params?: Record<string, string>
  onClick?: (item: MenuItem) => void
  defaultParams?: Record<string, string>
}

const lobbyMenuItems: MenuItem[] = [
  // { text: t('lobbyNav.reports'), onClick: handleClickMenu },
  // TODO: Lobby 入口需要重構，以解耦 currentGameId (SL-616)
  {
    text: t('lobbyNav.kickOffResult'),
    defaultParams: { gameId: 'LOTTOSIX' },
    routeName: 'lobby-game-results',

    onClick: handleClickMenu,
  },
  {
    text: t('lobbyNav.gameOrders'),
    defaultParams: { gameId: 'ALL' },
    routeName: 'lobby-orders',
    onClick: handleClickMenu,
  },
  // { text: t('lobbyNav.gameRules'), onClick: handleClickMenu },
  // { text: t('lobbyNav.announcements'), onClick: handleClickMenu },
  // { text: t('lobbyNav.personalInfo'), onClick: handleClickMenu },
  // {
  //   text: t('lobbyNav.switchLanguage'),
  //   icon: SwitchLang,
  //   onClick: handleClickMenu,
  // },
  // {
  //   text: t('lobbyNav.switchMobile'),
  //   icon: SwitchMobile,
  //   onClick: handleClickMenu,
  // },
  {
    text: t('topNav.logout'),
    icon: Logout,
    onClick: handleLogout,
  },
]

const gameMenuItems: MenuItem[] = [
  // { text: t('gameNav.announcementsHistory'), onClick: handleClickMenu },
  // { text: t('gameNav.contactUs'), onClick: handleClickMenu },
  // {
  //   text: t('gameNav.rules'),
  //   routeName: 'game-rules',
  //   params: { gameId: gameStore.currentGameId },
  //   onClick: handleClickMenu,
  // },
  // {
  //   text: t('gameNav.personalInfo'),
  //   routeName: 'personal-info',
  //   params: { gameId: gameStore.currentGameId },
  //   onClick: handleClickMenu,
  // },
  // { text: t('gameNav.changePassword'), onClick: handleClickMenu },
  {
    text: t('gameNav.gameResults'),
    routeName: 'game-results',
    params: { gameId: route.params.gameId as string },
    onClick: handleClickMenu,
  },
  {
    text: t('gameNav.gameOrders'),
    routeName: 'game-orders',
    params: { gameId: route.params.gameId as string },
    onClick: handleClickMenu,
  },
  // { text: t('gameNav.reports'), onClick: handleClickMenu },
  // { text: t('gameNav.lang'), onClick: handleClickMenu, icon: Lang },
  // { text: t('gameNav.mobile'), onClick: handleClickMenu, icon: Mobile },
  { text: t('gameNav.logout'), onClick: handleLogout, icon: Logout },
]

const currentMenuItems = computed(() => {
  return currentRouteName.value?.includes('lobby') ? lobbyMenuItems : gameMenuItems
})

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
        <div class="mb-[10px] text-center">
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
        <li
          v-for="item in currentMenuItems"
          :key="item.text"
          @click="item.onClick && item.onClick(item)"
          class="h-[39px]"
        >
          <div v-if="item.icon" class="flex w-full items-center gap-1 p-0">
            <img :src="item.icon" class="h-5 w-5 p-0" />
            {{ item.text }}
          </div>
          <template v-else>
            {{ item.text }}
          </template>
        </li>
      </ul>
    </div>
  </div>
</template>
