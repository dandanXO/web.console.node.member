<script setup lang="ts">
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'

import { useAuthStore, useGameStore } from '@/stores'

/**
 * TODO:
 * Data needed from game store:
 * - 下注金額
 * - 總和額度
 * - 剩餘額度
 * - 單筆上限
 * - 單筆下限
 *
 * Data needed from other store:
 * - User id
 * - User name
 */
const authStore = useAuthStore()
const gameStore = useGameStore()
const { deleteBet, clearBets, postCurrentBetsToWs } = gameStore
const { betsMap } = storeToRefs(gameStore)

const userId = ref('testzzzp01')
const userName = ref('測試站台直屬會員01')

const betsList = computed(() => {
  const betsMapList = Array.from(betsMap.value, ([number, units]) => ({
    number,
    units,
  }))
  return betsMapList
})

const handleDeleteBet = (betNumber: number) => {
  deleteBet(betNumber)
}

const handleClearBets = () => {
  clearBets()
}

const handleSendBets = () => {
  postCurrentBetsToWs()
}
</script>
<template>
  <!-- TODO: Remove bg at top level container -->
  <div
    class="flex min-w-[200px] flex-col whitespace-nowrap rounded-[20px] bg-[#363636] text-txt-base"
  >
    <!-- 會員資訊 -->
    <div
      class="flex w-full flex-col gap-1 rounded-t-[20px] bg-[#363636] px-[15px] py-[10px] text-[14px] text-white"
    >
      <div class="flex items-center gap-1">
        <img class="min-h-[28px] min-w-[28px]" src="@/assets/images/user-icon.svg" alt="User" />
        <div class="font-[700]">
          {{ userId }}
        </div>
      </div>
      <div class="mb-3 font-[400] text-[#D9D9D9]">
        <span class="mr-1">[</span>{{ userName }}<span class="ml-1">]</span>
      </div>

      <div class="flex items-center gap-2 font-[400]">
        <div>{{ $t('betDashboard.betAmount') }}</div>
        <div class="font-[700] text-main-400">0</div>
      </div>
      <div class="flex items-center gap-2 font-[400]">
        <div>{{ $t('betDashboard.totalAllowance') }}</div>
        <div class="font-[700] text-main-400">1000000</div>
      </div>
      <div class="flex items-center gap-2 font-[400]">
        <div>{{ $t('betDashboard.remainAllowance') }}</div>
        <div class="font-[700] text-main-400">997350</div>
      </div>
      <div class="flex items-center gap-2 font-[400]">
        <div>{{ $t('betDashboard.maxBet') }}</div>
        <div class="font-[700] text-main-400">20000</div>
      </div>
      <div class="flex items-center gap-2 font-[400]">
        <div>{{ $t('betDashboard.minBet') }}</div>
        <div class="font-[700] text-main-400">0</div>
      </div>
    </div>

    <div
      v-show="!authStore.isOddsMode"
      class="flex max-h-[422px] flex-1 flex-col overflow-auto bg-white"
    >
      <!-- Header -->
      <div class="flex w-full items-center justify-between bg-[#ECECEC] px-2 py-1">
        <div class="flex w-[33%] items-center justify-start text-[13px] font-[500] text-txt-tit">
          {{ $t('betDashboard.number') }}
        </div>
        <div class="flex w-[33%] items-center justify-center text-[13px] font-[500] text-txt-tit">
          {{ $t('betDashboard.unit') }}
        </div>
        <div class="flex w-[33%] items-center justify-end text-[13px] font-[500] text-txt-tit">
          {{ $t('betDashboard.deleteBet') }}
        </div>
      </div>

      <div
        v-for="bet in betsList"
        :key="bet.number"
        class="flex w-full items-center justify-between border-b py-1 pl-3 pr-2 hover:bg-txt-attention-light"
      >
        <div
          class="flex w-[33%] items-center justify-start text-[13px] font-[700] text-txt-attention"
        >
          {{ bet.number }}
        </div>
        <div class="flex w-[33%] items-center justify-center text-[13px] font-[500] text-txt-base">
          {{ bet.units }}
        </div>
        <div
          class="flex w-[33%] cursor-pointer items-center justify-end"
          @click="handleDeleteBet(bet.number)"
        >
          <img
            class="min-h-[28px] min-w-[28px]"
            src="@/assets/images/delete-bet-icon.svg"
            alt="Delete"
          />
        </div>
      </div>
    </div>

    <!-- TODO: "分組序號"尚未明確功能性 -->
    <div
      v-show="!authStore.isOddsMode"
      class="mt-auto bg-[#ECECEC] py-2 text-center text-[13px] font-[500] text-txt-card-tit"
    >
      {{ $t('betDashboard.groupNumber') }}
      <span class="text-[13px] font-[500] text-txt-card-base">
        ({{ $t('betDashboard.groupNumberHint') }})
      </span>
    </div>

    <div
      v-show="!authStore.isOddsMode"
      class="flex flex-col gap-2 rounded-b-[20px] bg-[#ECECEC] py-2"
    >
      <div class="flex items-center justify-center gap-1">
        <div class="text-[13px] font-[500] text-txt-card-base">
          {{ $t('betDashboard.select') }}
        </div>
        <div class="text-[13px] font-[500] text-main-900">
          {{ $t('betDashboard.sendBet') }}
        </div>
        <div class="text-[13px] font-[500] text-txt-card-base">
          {{ $t('betDashboard.toFinishBet') }}
        </div>
      </div>

      <div class="flex items-center justify-center gap-2 px-5">
        <button
          class="btn btn-ghost h-fit min-h-fit flex-1 rounded-[100px] bg-[#ACACAC] px-[12px] py-[4px] text-[13px] font-[700] text-white hover:bg-gray-500"
          @click="handleClearBets"
        >
          {{ $t('betDashboard.clear') }}
        </button>
        <button
          class="btn btn-primary h-fit min-h-fit flex-1 rounded-[100px] px-[12px] py-[4px] text-[13px] font-[700] text-white"
          @click="handleSendBets"
        >
          {{ $t('betDashboard.sendBet') }}
        </button>
      </div>
    </div>
  </div>
</template>
