<script setup lang="ts">
import { computed } from 'vue'
import VueCountdown from '@chenfengyuan/vue-countdown'

import { type GameSetting, SpanStatus, type GameTypeId } from '@/types'
import { padLeadingZero } from '@/utils/numbers'
import { useAppStore, useAuthStore, usePlayStore } from '@/stores'

import lottoSixPath from '@/assets/images/lobby-lottosix.png'
import lotto649Path from '@/assets/images/lobby-lotto649.png'
import lotto539Path from '@/assets/images/lobby-lotto539.png'
import lottoSyuanrdPath from '@/assets/images/lobby-syuanrd.png'
import lotto638Path from '@/assets/images/lobby-lotto638.png'

const GAME_BACKGROUND_IMAGE_MAP: {
  [key in GameTypeId]: string
} = {
  LOTTOSIX: lottoSixPath,
  LOTTO649: lotto649Path,
  LOTTO539: lotto539Path,
  SYUANRD: lottoSyuanrdPath,
  LOTTOCA5: lottoSyuanrdPath, // NOTE: Use the same cover picture as SYUANRD for now, since there's no SYUANRD in our system yet
  LOTTO638: lotto638Path,
}

interface Props {
  gameSetting: GameSetting
}

const props = defineProps<Props>()

const appStore = useAppStore()

const authStore = useAuthStore()

const playStore = usePlayStore()

const bgStyle = computed(() => ({
  backgroundImage: `url(${GAME_BACKGROUND_IMAGE_MAP[props.gameSetting.id]})`,
}))

const spanStatus = computed(() => {
  if (!props.gameSetting.span) return SpanStatus.closed
  return authStore.isOddsMode ? props.gameSetting.span.status_2 : props.gameSetting.span.status_1
})

const countDownTime = computed<number>(() => {
  if (!props.gameSetting.span) return 0

  const closedAt = authStore.isOddsMode
    ? props.gameSetting.span.closed_at_2
    : props.gameSetting.span.closed_at_1

  const openedAt = authStore.isOddsMode
    ? props.gameSetting.span.opened_at_2
    : props.gameSetting.span.opened_at_1

  const targetTime = spanStatus.value === SpanStatus.opened ? closedAt : openedAt
  if (!targetTime) return 0
  const timeDiff = Date.parse(targetTime) - Date.now()
  return timeDiff > 0 ? timeDiff : 0
})
</script>
<template>
  <div class="card w-[354px] overflow-hidden rounded-[20px] bg-white p-[10px] text-txt-card-tit">
    <div
      class="relative mx-[-10px] mb-[10px] mt-[-10px] flex min-h-[256px] min-w-[256px] flex-col justify-between bg-cover bg-center px-[10px] pt-[10px]"
      :style="bgStyle"
    >
      <!-- 開/關盤狀態指示條 -->
      <div
        class="relative z-20 flex items-center justify-center rounded-[20px] p-[5px] text-[14px] font-[700] text-white"
        :class="spanStatus === SpanStatus.opened ? `bg-wave-red` : `bg-wave-blue`"
      >
        {{ spanStatus === SpanStatus.opened ? $t('lobby.opening') : $t('lobby.closed') }}
      </div>

      <!-- 開/關盤倒數計時器 -->
      <div
        v-show="countDownTime > 0"
        class="relative z-20 mx-[-10px] flex items-center justify-center gap-1 bg-opacity-90 py-[4px] font-[900] text-white"
        :class="spanStatus === SpanStatus.opened ? `bg-wave-red` : `bg-wave-blue`"
      >
        {{ spanStatus === SpanStatus.opened ? $t('lobby.tillClose') : $t('lobby.tillOpen') }}
        <VueCountdown
          class="flex min-w-[75px] items-center justify-start font-[900]"
          :time="countDownTime"
          v-slot="{ hours, minutes, seconds }"
        >
          {{ padLeadingZero(hours, 2) }}:{{ padLeadingZero(minutes, 2) }}:{{
            padLeadingZero(seconds, 2)
          }}
        </VueCountdown>
      </div>

      <!-- 開/關盤背景圖 Mask -->
      <div
        class="absolute bottom-0 left-0 right-0 top-0 z-10 bg-gradient-to-r from-black/30 to-black/10"
        v-show="spanStatus !== SpanStatus.opened"
      ></div>
    </div>

    <div class="card-body flex w-full flex-col gap-[10px] p-0">
      <!-- 遊戲 Title -->
      <div class="text-center text-[24px] font-[700]">
        {{ $t(`games.${gameSetting.id}`) }}
      </div>

      <!-- 遊戲跳轉按鈕 -->
      <RouterLink
        class="btn btn-primary w-full rounded-[100px] text-[16px] font-[700] text-white"
        :class="
          spanStatus === SpanStatus.opened
            ? ''
            : 'btn-ghost cursor-not-allowed bg-wave-gray hover:bg-wave-gray'
        "
        :to="{
          name: 'game',
          params: {
            gameId: gameSetting.id,
            playId: playStore.currentMainPlayId,
          },
        }"
      >
        {{ $t('lobby.goBet') }}
      </RouterLink>
    </div>
  </div>
</template>
