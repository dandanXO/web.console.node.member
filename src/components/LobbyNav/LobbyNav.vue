<script setup lang="ts">
import { ref, type StyleValue } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

import { useAuthStore } from '@/stores'
import { LOBBY_NAV_VISIBILITY } from '@/utils/constants'
import kickOffIcon from '@/assets/images/kickoff-icon.svg'
import reportsIcon from '@/assets/images/reports-icon.svg'
import ledgerIcon from '@/assets/images/ledger-icon.svg'
import rulesIcon from '@/assets/images/rules-icon.svg'
import announcementsIcon from '@/assets/images/announcements-icon.svg'
import profileIcon from '@/assets/images/profile-icon.svg'

interface NavLink {
  id: string
  url: string
  iconUrl: string
  text: string
}

const { t } = useI18n()

const NAV_LINKS: NavLink[] = [
  {
    id: 'lobby-game-results',
    url: '/lobby/game-results',
    iconUrl: kickOffIcon,
    text: t('lobbyNav.kickOffResult'),
  },
  {
    id: 'reports',
    url: '/game-1',
    iconUrl: reportsIcon,
    text: t('lobbyNav.reports'),
  },
  {
    id: 'lobby-orders',
    url: '/lobby/orders',
    iconUrl: ledgerIcon,
    text: t('lobbyNav.gameOrders'),
  },
  {
    id: 'lobby-rules',
    url: '/lobby/rules',
    iconUrl: rulesIcon,
    text: t('lobbyNav.gameRules'),
  },
  {
    id: 'announcements',
    url: '/game-1',
    iconUrl: announcementsIcon,
    text: t('lobbyNav.announcements'),
  },
  {
    id: 'lobby-personal-info',
    url: '/lobby/personal-info',
    iconUrl: profileIcon,
    text: t('lobbyNav.personalInfo'),
  },
]

const authStore = useAuthStore()
const route = useRoute()

const navLinks = ref<NavLink[]>(NAV_LINKS.filter((link) => LOBBY_NAV_VISIBILITY[link.id] !== false))

const totalAllowance = ref(1000000)
const usedTotalAllowance = ref(2650)

const getIconStyles = (iconUrl: string): StyleValue => {
  return {
    mask: `url(${iconUrl})`,
    maskSize: 'cover',
    maskPosition: 'center',
  }
}
</script>

<template>
  <div
    class="flex w-full items-center justify-center gap-[40px] bg-[#e2e2e2] bg-gradient-to-r from-black/0 to-black/5 px-5 text-txt-base"
  >
    <div
      class="mr-auto select-none text-[30px] font-[700] text-main-900 drop-shadow-[0_1px_0_#fff]"
    >
      <RouterLink to="/"> SuperLottery </RouterLink>
    </div>

    <RouterLink
      v-for="link in navLinks"
      :class="[
        'group opacity-60 hover:text-txt-tit hover:opacity-100',
        { 'text-txt-tit opacity-100': route.name === link.id },
      ]"
      :key="link.id"
      :to="link.url"
    >
      <div class="flex flex-col items-center p-[5px] text-center">
        <div
          :class="[
            'h-[40px] w-[40px] group-hover:bg-main-900',
            {
              'bg-main-900': route.name === link.id,
              'bg-txt-base': route.name !== link.id,
            },
          ]"
          :style="getIconStyles(link.iconUrl)"
        ></div>
        <div class="font-noto-sans-tc text-sm font-[500]">
          {{ link.text }}
        </div>
      </div>
    </RouterLink>

    <div class="relative ml-auto flex items-center gap-1 px-2.5 py-3.5 font-noto-sans-tc">
      <div class="user-icon m-[3px] h-[44px] w-[44px]"></div>

      <div
        ref="memberPanel"
        class="flex flex-col items-end justify-center gap-[5px] text-right font-noto-sans-tc text-sm font-[700]"
      >
        <div v-if="authStore.userInfo">
          <span class="font-[700]">{{ authStore.userInfo.username }}</span>
          <span class="font-[400]"> [{{ authStore.userInfo.name }}]</span>
        </div>
        <div class="font-[700]">
          {{ $t('lobbyNav.totalAllowance') }}
          <span class="font-[700] text-wave-blue">{{ totalAllowance }}</span>
          [{{ $t('lobbyNav.usedAllowance') }}
          <span class="font-[700] text-wave-red">{{ usedTotalAllowance }}</span>
          ]
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.user-icon {
  mask: url('@/assets/images/user-icon.svg');
  background-color: theme('colors.main-700');
  mask-size: cover;
}
</style>
