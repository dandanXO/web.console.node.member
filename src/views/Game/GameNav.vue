<script setup lang="ts">
import { computed } from 'vue'
import VueCountdown from '@chenfengyuan/vue-countdown'

import { useGameStore } from '@/stores'
import { SpanStatus } from '@/types'
import { padLeadingZero } from '@/utils/numbers'

const gameStore = useGameStore()

const isSpanOpen = computed(() => {
  return gameStore.currentGameInfo?.span?.status === SpanStatus.opened
})

const showSpanCode = computed(() => {
  return gameStore.currentGameInfo?.span && gameStore.currentGameInfo.span.status !== null
})

const showCountDown = computed(() => {
  if (!gameStore.currentGameInfo?.span || gameStore.currentGameInfo.span.status === null) {
    return false
  }
  if (gameStore.currentGameInfo.span.status === SpanStatus.opened) {
    return true
  }
  return Date.now() < Date.parse(gameStore.currentGameInfo.span.opened_at)
})

const countDownTime = computed(() => {
  if (!gameStore.currentGameInfo?.span || gameStore.currentGameInfo.span.status === null) return 0
  if (gameStore.currentGameInfo.span.status === SpanStatus.opened) {
    const timeDiff = Date.parse(gameStore.currentGameInfo.span.closed_at) - Date.now()
    return timeDiff
  } else {
    const timeDiff = Date.parse(gameStore.currentGameInfo.span.opened_at) - Date.now()
    return timeDiff
  }
})

// In case time difference is greater than one day
const transformDaysToHours = (props: any) => {
  const newProps = { ...props }
  newProps.hours += newProps.days * 24
  return newProps
}
</script>

<template>
  <div
    class="flex w-full items-center justify-between bg-[#2E2E2E] bg-gradient-to-r from-black/0 to-black/5 px-6 py-6 text-txt-base-dark"
  >
    <RouterLink
      class="mr-auto text-[30px] font-[700] text-main-900 drop-shadow-[0_1px_0_rgba(255,255,255,0.4)]"
      to="/"
    >
      SuperLottery
    </RouterLink>

    <!-- TODO: Tune icons & CSS for each router link -->
    <div
      class="flex items-center justify-center [&>:not(:last-child)]:border-r [&>:not(:last-child)]:border-[#ffffff30]"
    >
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        <div class="flex items-center justify-center gap-1">
          <img class="h-[13px] w-[13px]" src="/src/assets/images/home-icon.svg" alt="Lobby" />
          {{ $t('gameNav.lobby') }}
        </div>
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.announcementsHistory') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.contactUs') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.rules') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.currentRoundBetReceipts') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.personalInfo') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.changePassword') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.gameResults') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.betReceipts') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.ledger') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.reports') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.interconnectGameReports') }}
      </RouterLink>
    </div>

    <div class="ml-auto flex flex-col gap-[5px] font-noto-sans-tc text-white">
      <div
        class="flex flex-row items-center gap-1"
        :class="showSpanCode ? 'justify-between' : 'justify-center'"
      >
        <div class="text-[20px] font-[700] leading-[29px] tracking-[1px]">
          {{ gameStore.currentGameInfo?.name }}
        </div>
        <div
          v-if="showSpanCode"
          class="rounded-[20px] bg-wave-red px-2.5 py-0.5 text-[13px] tracking-[0.65px]"
        >
          {{ gameStore.currentGameInfo?.span?.code + $t('gameNav.span') }}
        </div>
      </div>
      <div v-if="showCountDown" class="flex flex-row">
        <div
          class="rounded-l-[20px] px-[15px] py-0.5 text-[14px] tracking-[0.7px]"
          :class="isSpanOpen ? 'bg-wave-red' : 'bg-wave-blue'"
        >
          {{ isSpanOpen ? $t('gameNav.opened') : $t('gameNav.closed') }}
        </div>
        <div class="rounded-r-[20px] bg-[#555] px-[15px] py-0.5 text-[14px] tracking-[0.7px]">
          {{ isSpanOpen ? $t('gameNav.tillClose') : $t('gameNav.tillOpen') }}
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
      <div
        v-else
        class="self-end rounded-[20px] bg-wave-blue px-[15px] py-0.5 text-[14px] tracking-[0.7px]"
      >
        {{ $t('gameNav.closed') }}
      </div>
    </div>
  </div>
</template>
