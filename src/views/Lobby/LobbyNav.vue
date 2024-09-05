<script setup lang="ts">
import { ref, type StyleValue } from 'vue'

import { useAuthStore } from '@/stores'

import kickOffIconPath from '@/assets/images/kickoff-icon.svg'
import reportsIconPath from '@/assets/images/reports-icon.svg'
import ledgerIconPath from '@/assets/images/ledger-icon.svg'
import rulesIconPath from '@/assets/images/rules-icon.svg'
import announcementsIconPath from '@/assets/images/announcements-icon.svg'
import profileIconPath from '@/assets/images/profile-icon.svg'

interface NavLink {
  id: string
  url: string
  iconUrl: string
  text: string
}

const NAV_LINKS: NavLink[] = [
  {
    id: 'kickOff',
    url: '/game-1',
    iconUrl: kickOffIconPath,
    text: 'kickOffResult',
  },
  {
    id: 'reports',
    url: '/game-1',
    iconUrl: reportsIconPath,
    text: 'reports',
  },
  {
    id: 'ledger',
    url: '/game-1',
    iconUrl: ledgerIconPath,
    text: 'ledger',
  },
  {
    id: 'rules',
    url: '/game-1',
    iconUrl: rulesIconPath,
    text: 'gameRules',
  },
  {
    id: 'announcements',
    url: '/game-1',
    iconUrl: announcementsIconPath,
    text: 'announcements',
  },
  {
    id: 'profile',
    url: '/game-1',
    iconUrl: profileIconPath,
    text: 'personalInfo',
  },
]

const authStore = useAuthStore()

const navLinks = ref<NavLink[]>(NAV_LINKS)

const totalAllowance = ref(1000000)
const usedTotalAllowance = ref(2650)
const packageAllowance = ref(0)
const usedPackageAllowance = ref(0)
const deposit = ref(0)
const usedDeposit = ref(0)
const gameAllowance = ref(0)
const usedGameAllowance = ref(0)

const getIconStyles = (iconUrl: string): StyleValue => {
  return {
    maskImage: `url(${iconUrl})`,
    maskSize: 'cover',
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
      SuperLottery
    </div>

    <RouterLink
      v-for="link in navLinks"
      class="function-btn opacity-60 hover:text-txt-tit hover:opacity-100"
      :key="link.id"
      :to="link.url"
    >
      <div class="flex flex-col items-center p-[5px] text-center">
        <div class="lobby-icon h-[40px] w-[40px]" :style="getIconStyles(link.iconUrl)"></div>
        <div class="font-noto-sans-tc text-sm font-[500]">
          {{ $t('lobbyNav.' + link.text) }}
        </div>
      </div>
    </RouterLink>

    <div class="relative ml-auto flex items-center gap-1 px-2.5 py-3.5 font-noto-sans-tc">
      <details class="dropdown static">
        <summary class="relative flex cursor-pointer">
          <div class="user-icon m-[3px] h-[44px] w-[44px]"></div>
          <div class="absolute bottom-0 right-0 rounded-full bg-main-700">
            <img src="/src/assets/images/arrow-down-icon.svg" />
          </div>
        </summary>
        <div
          class="dropdown-content right-0 top-full z-[1] rounded-b-lg bg-white px-2.5 pb-[15px] pt-2.5 shadow-[0_0_13px_0_rgba(0,0,0,0.45)]"
        >
          <table class="dropdown-table table-auto text-nowrap">
            <tbody>
              <tr>
                <td>{{ $t('lobbyNav.totalAllowance') }}</td>
                <td class="text-wave-blue">{{ totalAllowance }}</td>
                <td>{{ $t('lobbyNav.usedAllowanceShort') }}</td>
                <td class="text-wave-red">{{ usedTotalAllowance }}</td>
              </tr>
              <tr>
                <td>{{ $t('lobbyNav.packageAllowance') }}</td>
                <td class="text-wave-blue">{{ packageAllowance }}</td>
                <td>{{ $t('lobbyNav.usedAllowanceShort') }}</td>
                <td class="text-wave-red">{{ usedPackageAllowance }}</td>
              </tr>
              <tr>
                <td>{{ $t('lobbyNav.deposit') }}</td>
                <td class="text-wave-blue">{{ deposit }}</td>
                <td>{{ $t('lobbyNav.usedAllowanceShort') }}</td>
                <td class="text-wave-red">{{ usedDeposit }}</td>
              </tr>
              <tr>
                <td>{{ $t('lobbyNav.gameAllowance') }}</td>
                <td class="text-wave-blue">{{ gameAllowance }}</td>
                <td>{{ $t('lobbyNav.usedAllowanceShort') }}</td>
                <td class="text-wave-red">{{ usedGameAllowance }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </details>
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

.lobby-icon {
  background-color: theme('colors.txt-base');
}

.function-btn:hover {
  .lobby-icon {
    background-color: theme('colors.main-900');
  }
}

.dropdown-table {
  td {
    padding-top: 5px;
    padding-bottom: 5px;
    padding-right: 10px;
    padding-left: 10px;
    font-weight: 500;
    font-size: 15px;
  }

  tr:not(:last-child) {
    border-color: #ececec;
    border-bottom-width: 1px;
  }
}
</style>
