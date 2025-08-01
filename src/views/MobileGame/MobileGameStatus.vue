<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import VueCountdown from '@chenfengyuan/vue-countdown'
import BigNumber from 'bignumber.js'
import ScrollArea from '@/components/ScrollArea'

import { useGameStore, useAuthStore } from '@/stores'
import { SpanStatus } from '@/types'
import { padLeadingZero } from '@/utils/numbers'
import { transformDaysToHours } from '@/utils/time'

const gameStore = useGameStore()
const authStore = useAuthStore()
const { isSpanOpened, spanStatus } = storeToRefs(gameStore)

const isDetailOpen = ref(false)

const userBalance = computed(() => {
  // TODO: 未來新增用戶多組 wallets 時, 判別要取哪個 wallet 的邏輯
  return new BigNumber(authStore.userInfo?.wallets?.find((item) => item.balance)?.balance ?? 0)
    .toNumber()
    .toLocaleString('en-US', {
      maximumFractionDigits: 2,
    })
})

const closedAt = computed(() => {
  if (!gameStore.currentGameSetting?.span) return null
  return authStore.isOddsMode
    ? gameStore.currentGameSetting.span.closed_at_2
    : gameStore.currentGameSetting.span.closed_at_1
})

const openedAt = computed(() => {
  if (!gameStore.currentGameSetting?.span) return null
  return authStore.isOddsMode
    ? gameStore.currentGameSetting.span.opened_at_2
    : gameStore.currentGameSetting.span.opened_at_1
})

const countDownTime = computed(() => {
  if (!gameStore.currentGameSetting?.span || spanStatus.value === null) return 0

  const targetTime = spanStatus.value === SpanStatus.opened ? closedAt.value : openedAt.value
  if (!targetTime) return 0
  const timeDiff = Date.parse(targetTime) - Date.now()
  return timeDiff > 0 ? timeDiff : 0
})
</script>

<template>
  <ScrollArea class="w-full bg-main-900">
    <div
      class="flex h-[35px] items-center text-nowrap px-[5px] font-arial text-[13px]"
      :class="gameStore.currentGameSetting?.span?.code ? 'justify-between' : 'justify-end'"
    >
      <div class="flex items-center gap-[5px]" v-if="gameStore.currentGameSetting?.span?.code">
        <div v-if="!!spanStatus" class="font-arial text-[13px] font-bold text-[#FDFFAB]">
          {{ gameStore.currentGameSetting?.span?.code + $t('gameNav.span') }}
        </div>
        <div
          class="rounded-[3px] px-[4px] py-[2px] text-[11px] text-white"
          :class="isSpanOpened ? 'bg-wave-red' : 'bg-wave-blue'"
        >
          {{ isSpanOpened ? $t('gameNav.opened') : $t('gameNav.closed') }}
        </div>
        <div
          v-if="countDownTime > 0"
          class="flex flex-1 items-center gap-[2px] py-0.5 text-[11px] font-bold text-white"
        >
          {{ isSpanOpened ? $t('gameNav.tillClose') : $t('gameNav.tillOpen') }}
          <VueCountdown
            :time="countDownTime"
            v-slot="{ hours, minutes, seconds }"
            :transform="transformDaysToHours"
          >
            {{ padLeadingZero(hours, 2) }}:{{ padLeadingZero(minutes, 2) }}:{{
              padLeadingZero(seconds, 2)
            }}
          </VueCountdown>
        </div>
      </div>
      <div class="flex shrink-0 items-center">
        <div
          tabindex="0"
          class="flex shrink-0 cursor-pointer items-center gap-[2px] font-medium text-white"
        >
          <img src="@/assets/images/topbar-dollar-icon.svg" class="mr-[3px]" />
          <span class="font-bold text-[#FDFFAB]">{{ userBalance }}</span>
        </div>
        <div
          class="ml-2 flex h-[19px] w-[19px] items-center justify-center rounded-full bg-[#FFD156]"
        >
          <img
            src="@/assets/images/mobile/arrow-close.svg"
            :class="{ 'rotate-180': isDetailOpen }"
          />
        </div>
      </div>
    </div>
  </ScrollArea>
</template>
