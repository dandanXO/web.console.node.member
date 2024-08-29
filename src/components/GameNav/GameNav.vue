<script setup lang="ts">
import { computed } from 'vue'
import VueCountdown from '@chenfengyuan/vue-countdown'

import { useGameStore } from '@/stores'
import { SpanStatus } from '@/types'
import { padLeadingZero } from '@/utils/numbers'

const gameStore = useGameStore()

const countDownTime = computed(() => {
  if (!gameStore.currentGameInfo?.span) return 0

  if (gameStore.currentGameInfo?.span?.status === SpanStatus.opened) {
    const timeDiff =
      Date.parse(gameStore.currentGameInfo?.span?.closed_at) -
      Date.parse(gameStore.currentGameInfo?.span?.opened_at)
    return timeDiff
  } else {
    const timeDiff = Date.parse(gameStore.currentGameInfo?.span?.opened_at) - Date.now()
    return timeDiff
  }
})

const navItems = [
  { name: 'lobby', label: 'gameNav.lobby', icon: '/src/assets/images/home-icon.svg' },
  { name: 'lobby', label: 'gameNav.announcementsHistory' },
  { name: 'lobby', label: 'gameNav.contactUs' },
  { name: 'lobby', label: 'gameNav.rules' },
  { name: 'lobby', label: 'gameNav.currentRoundBetReceipts' },
  { name: 'lobby', label: 'gameNav.personalInfo' },
  { name: 'lobby', label: 'gameNav.changePassword' },
  { name: 'lobby', label: 'gameNav.gameResults' },
  {
    name: 'game-receipts',
    label: 'gameNav.betReceipts',
    params: { gameId: gameStore.currentGameId, spanId: gameStore.currentSpanId },
  },
  { name: 'lobby', label: 'gameNav.ledger' },
  { name: 'lobby', label: 'gameNav.reports' },
  { name: 'lobby', label: 'gameNav.interconnectGameReports' },
]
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

    <div
      class="flex items-center justify-center [&>:not(:last-child)]:border-r [&>:not(:last-child)]:border-[#ffffff30]"
    >
      <RouterLink
        v-for="item in navItems"
        :key="item.label"
        class="px-2 hover:text-white"
        :to="{ name: item.name, params: item.params }"
        active-class="text-main-400 hover:text-main-400"
      >
        <div v-if="item.icon" class="flex items-center justify-center gap-1">
          <img class="h-[13px] w-[13px]" :src="item.icon" :alt="$t(item.label)" />
          {{ $t(item.label) }}
        </div>
        <template v-else>
          {{ $t(item.label) }}
        </template>
      </RouterLink>
    </div>

    <div class="ml-auto flex flex-col gap-[5px] font-noto-sans-tc text-white">
      <div class="flex flex-row items-center justify-between">
        <div class="text-[20px] font-[700] leading-[29px] tracking-[1px]">
          {{ gameStore.currentGameInfo?.name }}
        </div>
        <div class="rounded-[20px] bg-wave-red px-2.5 py-0.5 text-[13px] tracking-[0.65px]">
          {{ gameStore.currentGameInfo?.span?.code + $t('gameNav.span') }}
        </div>
      </div>
      <div class="flex flex-row">
        <div class="rounded-l-[20px] bg-wave-red px-[15px] py-0.5 text-[14px] tracking-[0.7px]">
          {{
            gameStore.currentGameInfo?.span?.status === SpanStatus.opened
              ? $t('gameNav.opened')
              : $t('gameNav.closed')
          }}
        </div>
        <div class="rounded-r-[20px] bg-[#555] px-[15px] py-0.5 text-[14px] tracking-[0.7px]">
          {{
            gameStore.currentGameInfo?.span?.status === SpanStatus.opened
              ? $t('gameNav.tillClose')
              : $t('gameNav.tillOpen')
          }}
          <VueCountdown :time="countDownTime" v-slot="{ hours, minutes, seconds }">
            {{ padLeadingZero(hours, 2) }}:{{ padLeadingZero(minutes, 2) }}:{{
              padLeadingZero(seconds, 2)
            }}
          </VueCountdown>
        </div>
      </div>
    </div>
  </div>
</template>
