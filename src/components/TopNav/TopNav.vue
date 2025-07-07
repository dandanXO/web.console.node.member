<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import dayjs from 'dayjs'
import BigNumber from 'bignumber.js'

import { useAuthStore, useSocketStore } from '@/stores'

let timer: ReturnType<typeof setInterval>

const currentTime = ref(dayjs().format('YYYY-MM-DD HH:mm:ss'))

const announcementText = ref(
  '樂刮尋寶接鈔趣！刮刮樂「海底大尋寶」頭獎300萬元、「鈔票滿天飛」頭獎200萬元',
)

// TODO: fetch from WS
const userData = ref({
  usedBetAmount: 0,
  betAmount: 997350,
  usedRemainAllowance: 997350,
  remainAllowance: 1000000,
  maxBet: 20000,
  minBet: 10,
  usedTotalAllowance: 2650,
  totalAllowance: 1000000,
  usedPackageAllowance: 0,
  packageAllowance: 0,
  usedGameAllowance: 0,
  gameAllowance: 0,
  usedDeposit: 0,
  deposit: 0,
})

const authStore = useAuthStore()
const socketStore = useSocketStore()

const userBalance = computed(() => {
  // TODO: 未來新增用戶多組 wallets 時, 判別要取哪個 wallet 的邏輯
  return new BigNumber(
    authStore.userInfo?.wallets?.find((item) => item.balance)?.balance ?? 0,
  ).toFixed(0)
})

const userDataItems = computed(() => [
  {
    key: 'betAmount',
    usedValue: userData.value.usedBetAmount,
    totalValue: userData.value.betAmount,
  },
  {
    key: 'remainAllowance',
    usedValue: userData.value.usedRemainAllowance,
    totalValue: userData.value.remainAllowance,
  },
  {
    key: 'maxBet',
    value: userData.value.maxBet,
  },
  {
    key: 'minBet',
    value: userData.value.minBet,
  },
  {
    key: 'totalAllowance',
    usedValue: userData.value.usedTotalAllowance,
    totalValue: userData.value.totalAllowance,
  },
  {
    key: 'packageAllowance',
    usedValue: userData.value.usedPackageAllowance,
    totalValue: userData.value.packageAllowance,
  },
  {
    key: 'gameAllowance',
    usedValue: userData.value.usedGameAllowance,
    totalValue: userData.value.gameAllowance,
  },
  {
    key: 'deposit',
    usedValue: userData.value.usedDeposit,
    totalValue: userData.value.deposit,
  },
])

const handleLogout = () => {
  authStore.logout()
}

/**
 * NOTE:
 * 這邊選擇使用 watch 而非 onMounted 原因在於, TopNav 是在 RouterView 外層的 SFC,
 * 不受 router navigation guard WS connection state 的判別影響, 所以必須在此自行判別 WS 連線狀態。
 */
watch(
  () => socketStore.status,
  (newStatus) => {
    if (newStatus === 'OPEN') {
      authStore.getUserInfoFromWs()
    }
  },
  {
    immediate: true,
  },
)

onMounted(() => {
  timer = setInterval(() => {
    currentTime.value = dayjs().format('YYYY-MM-DD HH:mm:ss')
  }, 1000)
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<template>
  <div
    class="relative flex w-full items-center justify-end gap-4 bg-main-900 px-6 py-1 text-[14px] text-white"
  >
    <!-- TODO: Fetch marquee content from API -->
    <div v-show="false" class="mr-auto font-[500]">
      {{ $t('topNav.announcements') }} ｜ {{ announcementText }}
    </div>

    <div class="flex items-center gap-[5px] font-medium">
      <img src="@/assets/images/topbar-user-icon.svg" />
      <span class="font-normal">{{ authStore.userInfo?.username }}</span>
    </div>

    <div class="dropdown dropdown-bottom">
      <div tabindex="0" class="flex items-center gap-[5px] font-medium">
        <img src="@/assets/images/topbar-dollar-icon.svg" />
        <span class="font-normal">{{ userBalance }}</span>
      </div>

      <div
        v-if="false"
        tabindex="0"
        class="menu dropdown-content -left-2 z-[1] translate-y-1 rounded-b-lg bg-white px-5 pb-[15px] pt-2.5 shadow-[0_0_13px_0_rgba(0,0,0,0.45)]"
      >
        <table
          class="dropdown-table min-width-[253px] table-auto text-nowrap font-noto-sans-tc text-[15px]"
        >
          <tbody>
            <tr :class="item.key" v-for="item in userDataItems" :key="item.key">
              <td class="min-w-[80px] py-[5px] font-medium text-txt-card-base">
                {{ $t(`topNav.${item.key}`) }}
              </td>
              <td class="flex items-center gap-[5px] py-[5px] font-medium">
                <template v-if="'value' in item">
                  <span class="font-medium text-wave-red">{{ item.value }}</span>
                </template>
                <template v-else>
                  <span class="font-medium text-wave-red">{{ item.usedValue }}</span>
                  <span class="font-medium text-txt-attention-disable">/</span>
                  <span class="font-medium text-wave-blue">{{ item.totalValue }}</span>
                </template>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- TODO: Fetch host UTC and transfer from local Date -->
    <div class="flex items-center gap-1">
      <img src="@/assets/images/clock-icon.svg" alt="Clock" />
      <div class="min-w-[145px] font-[500]">
        {{ currentTime }}
      </div>
    </div>

    <!-- TODO: Need locale API, use user-settings store for local storage base info -->
    <button>
      <img
        class="border-color-white min-h-[20px] min-w-[20px] rounded-full border border-opacity-70"
        src="@/assets/images/tw-icon.svg"
        alt="Taiwan"
      />
    </button>

    <!-- TODO: Mobile mode -->
    <button v-show="false">
      <img class="min-h-[20px] min-w-[20px]" src="@/assets/images/mobile-icon.svg" alt="Mobile" />
    </button>

    <!-- TODO: Button CSS -->
    <button class="flex items-center gap-1" @click="handleLogout">
      <img src="@/assets/images/logout-icon.svg" alt="Logout" />
      <div class="font-[500]">
        {{ $t('topNav.logout') }}
      </div>
    </button>
  </div>
</template>

<style scoped lang="scss">
.dropdown-content {
  clip-path: inset(0px -13px -13px -13px); // remove top box shadow

  .dropdown-table {
    tr {
      border-color: #ececec;
      border-bottom-width: 1px;
    }

    tr.minBet {
      border-color: #d7d7d7 !important;
      border-bottom-width: 2px !important;
    }
  }
}
</style>
