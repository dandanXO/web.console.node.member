<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import VueCountdown from '@chenfengyuan/vue-countdown'

import { type GamePreviewInfo, SpanStatus } from '@/types'
import { formatTwoDigitsTime } from '@/utils/time'

const GAME_BACKGROUND_IMAGE_MAP: {
  [key: string]: string
} = {
  '1': 'lobby-lottosix.png',
  '2': 'lobby-lotto649.png',
  '3': 'lobby-lotto539.png',
  '4': 'lobby-syuanrd.png',
  '5': 'lobby-lotto638.png',
}

const { game } = defineProps<{ game: GamePreviewInfo }>()

const bgStyle = computed(() => ({
  backgroundImage: `url('/src/assets/images/${GAME_BACKGROUND_IMAGE_MAP[game.gametype_id]}')`,
}))

const countDownTime = computed(() => {
  if (game.span.status === SpanStatus.opened) {
    const timeDiff = +game.span.closed_at - +game.span.opened_at
    return timeDiff
  } else {
    const timeDiff = +game.span.opened_at - Date.now()
    return timeDiff
  }
})
</script>
<template>
  <div class="card w-[354px] overflow-hidden rounded-[20px] bg-white p-[10px] text-txt-cardtit">
    <div
      class="relative mx-[-10px] mb-[10px] mt-[-10px] flex min-h-[256px] min-w-[256px] flex-col justify-between bg-cover bg-center px-[10px] pt-[10px]"
      :style="bgStyle"
    >
      <!-- 開/關盤指示條 -->
      <div
        class="relative z-20 flex items-center justify-center rounded-[20px] p-[5px] text-[14px] font-[700] text-white"
        :class="game.span.status === SpanStatus.opened ? `bg-wave-red` : `bg-wave-blue`"
      >
        {{ game.span.status === SpanStatus.opened ? $t('lobby.opening') : $t('lobby.closed') }}
      </div>

      <!-- 開/收盤倒數計時器 -->
      <div
        class="relative z-20 mx-[-10px] flex items-center justify-center gap-1 bg-opacity-90 py-[4px] font-[900] text-white"
        :class="game.span.status === SpanStatus.opened ? `bg-wave-red` : `bg-wave-blue`"
      >
        {{ game.span.status === SpanStatus.opened ? $t('lobby.tillClose') : $t('lobby.tillOpen') }}
        <VueCountdown
          class="flex min-w-[75px] items-center justify-start font-[900]"
          :time="countDownTime"
          v-slot="{ hours, minutes, seconds }"
        >
          {{ formatTwoDigitsTime(hours) }}:{{ formatTwoDigitsTime(minutes) }}:{{
            formatTwoDigitsTime(seconds)
          }}
        </VueCountdown>
      </div>

      <!-- 開/關盤背景圖 Mask -->
      <div
        class="absolute bottom-0 left-0 right-0 top-0 z-10 bg-gradient-to-r from-black/30 to-black/10"
        v-show="game.span.status === SpanStatus.created"
      ></div>
    </div>

    <div class="card-body flex w-full flex-col gap-[10px] p-0">
      <!-- 遊戲 Title -->
      <div class="text-center text-[24px] font-[700]">
        {{ $t(`games.${game.gametype_id}`) }}
      </div>

      <!-- 遊戲跳轉按鈕 -->
      <RouterLink
        class="btn btn-primary w-full rounded-[100px] text-[16px] font-[700] text-white"
        :class="
          game.span.status === SpanStatus.opened
            ? ''
            : 'bg-wave-gray hover:bg-wave-gray btn-ghost cursor-not-allowed'
        "
        :to="{
          name: 'game',
          params: {
            gameId: game.gametype_id,
          },
        }"
      >
        {{ $t('lobby.goBet') }}
      </RouterLink>
    </div>
  </div>
</template>
