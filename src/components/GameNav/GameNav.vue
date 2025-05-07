<script setup lang="ts">
import { computed } from 'vue'
import VueCountdown from '@chenfengyuan/vue-countdown'
import { useRoute } from 'vue-router'

import { useGameStore, useAuthStore } from '@/stores'
import { SpanStatus } from '@/types'
import { padLeadingZero } from '@/utils/numbers'
import { transformDaysToHours } from '@/utils/time'

import homeIconPath from '@/assets/images/home-icon.svg'
import backToGameIconPath from '@/assets/images/back-to-game-icon.svg'

const gameStore = useGameStore()
const authStore = useAuthStore()
const route = useRoute()

interface NavItem {
  name: string
  label: string
  icon?: string
  params?: Record<string, string>
}

const navItems = computed<NavItem[]>(() => {
  const baseItems: NavItem[] = [
    { name: 'lobby', label: 'gameNav.lobby', icon: homeIconPath },
    { name: 'lobby', label: 'gameNav.announcementsHistory' },
    { name: 'lobby', label: 'gameNav.contactUs' },
    {
      name: 'game-rules',
      label: 'gameNav.rules',
      params: { gameId: gameStore.currentGameId },
    },
    {
      name: 'personal-info',
      label: 'gameNav.personalInfo',
      params: { gameId: gameStore.currentGameId },
    },
    { name: 'lobby', label: 'gameNav.changePassword' },
    {
      name: 'game-results',
      label: 'gameNav.gameResults',
      params: { gameId: gameStore.currentGameId },
    },
    {
      name: 'game-orders',
      label: 'gameNav.gameOrders',
      params: { gameId: gameStore.currentGameId },
    },
    { name: 'lobby', label: 'gameNav.reports' },
  ]

  const conditionalItems: NavItem[] =
    route.name !== 'game'
      ? [
          {
            name: 'game',
            label: 'gameNav.backToGame',
            icon: backToGameIconPath,
            params: { gameId: gameStore.currentGameId },
          },
        ]
      : []

  return baseItems.concat(conditionalItems)
})

const spanStatus = computed(() => {
  if (!gameStore.currentGameSetting?.span) return SpanStatus.closed
  return authStore.isOddsMode
    ? gameStore.currentGameSetting.span.status_2
    : gameStore.currentGameSetting.span.status_1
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

const isSpanOpen = computed(() => spanStatus.value === SpanStatus.opened)

const showSpanCode = computed(() => !!spanStatus.value)

const countDownTime = computed(() => {
  if (!gameStore.currentGameSetting?.span || spanStatus.value === null) return 0

  const targetTime = spanStatus.value === SpanStatus.opened ? closedAt.value : openedAt.value
  if (!targetTime) return 0
  const timeDiff = Date.parse(targetTime) - Date.now()
  return timeDiff > 0 ? timeDiff : 0
})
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
        active-class="text-main-400 hover:!text-main-400"
      >
        <div v-if="item.icon" class="flex items-center justify-center gap-1">
          <img class="h-[13px] w-[13px]" :src="item.icon" :alt="$t(item.label)" />
          {{ $t(item.label) }}
        </div>
        <template v-else>{{ $t(item.label) }}</template>
      </RouterLink>
    </div>

    <div class="ml-auto flex flex-col gap-[5px] font-noto-sans-tc text-white">
      <div
        class="flex flex-row items-center gap-[10px]"
        :class="showSpanCode ? 'justify-between' : 'justify-center'"
      >
        <div class="text-[20px] font-[700] leading-[29px] tracking-[1px]">
          {{ gameStore.currentGameSetting?.name }}
        </div>
        <div
          v-if="showSpanCode"
          class="rounded-[20px] bg-wave-red px-2.5 py-0.5 text-[13px] tracking-[0.65px]"
        >
          {{ gameStore.currentGameSetting?.span?.code + $t('gameNav.span') }}
        </div>
      </div>
      <div v-if="countDownTime > 0" class="flex flex-row">
        <div
          class="rounded-l-[20px] px-[15px] py-0.5 text-[14px] tracking-[0.7px]"
          :class="isSpanOpen ? 'bg-wave-red' : 'bg-wave-blue'"
        >
          {{ isSpanOpen ? $t('gameNav.opened') : $t('gameNav.closed') }}
        </div>
        <div
          class="flex flex-1 items-center justify-center gap-[5px] rounded-r-[20px] bg-[#555] px-[15px] py-0.5 text-[14px] tracking-[0.7px]"
        >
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
