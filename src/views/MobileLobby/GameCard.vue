<script setup lang="ts">
import { computed } from 'vue'
import VueCountdown from '@chenfengyuan/vue-countdown'

import { type GameSetting, SpanStatus, type GameTypeId } from '@/types'
import { padLeadingZero } from '@/utils/numbers'
import { useAuthStore, usePlayStore } from '@/stores'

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

  // TODO: need to confirm data structure with Sean wether there's started_at_2 & started_at_1
  // const startedAt = authStore.isOddsMode
  //   ? props.gameInfo.span.started_at_2
  //   : props.gameInfo.span.started_at_1

  let timeDiff
  if (spanStatus.value === SpanStatus.opened) {
    if (!closedAt) return 0
    timeDiff = Date.parse(closedAt) - Date.now()
  } else {
    if (!props.gameSetting.span.started_at) return 0
    timeDiff = Date.parse(props.gameSetting.span.started_at) - Date.now()
  }
  return timeDiff > 0 ? timeDiff : 0
})
</script>
<template>
  <RouterLink
    :to="{
      name: 'game',
      params: {
        gameId: gameSetting.id,
        playId: playStore.currentMainPlayId,
        spanId: gameSetting.span?.id,
      },
    }"
  >
    <div class="card overflow-hidden rounded-[8px] bg-white text-txt-card-tit">
      <div
        class="relative mx-[-10px] flex min-h-[175px] min-w-[175px] flex-col justify-between bg-cover bg-center p-0"
        :style="bgStyle"
      >
        <!-- 開/關盤指示條 -->
        <div
          class="relative z-20 flex w-full items-center justify-center py-[3px] text-[14px] font-[700] text-white"
          :class="spanStatus === SpanStatus.opened ? `bg-wave-red` : `bg-wave-blue`"
        >
          {{ spanStatus === SpanStatus.opened ? $t('lobby.opening') : $t('lobby.closed') }}
        </div>

        <!-- 開/收盤倒數計時器 -->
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
        <div class="py-[5px] text-center text-[16px]">
          {{ $t(`games.${gameSetting.id}`) }}
        </div>

        <!-- 遊戲跳轉按鈕 -->
      </div>
    </div>
  </RouterLink>
</template>
