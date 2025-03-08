<script setup lang="ts">
import { computed, onMounted } from 'vue'
import dayjs from 'dayjs'

import type { GameResult, DoubleResultKeys, SingleResultKeys, TemaResultKeys } from '@/types/game'
import { gameHistoryDetailTitleMap } from '@/utils/constants'
import { getBallColorByNumber, getZodiacByNumber } from '@/utils/game'
import { padLeadingZero } from '@/utils/numbers'
import ViewScrollBar from '@/components/ViewScrollBar'
import { useGameStore } from '@/stores'

const props = defineProps<{
  gameFilterId: string
}>()

const gameStore = useGameStore()

const zhengKeys: DoubleResultKeys[] = [
  'zhengyi',
  'zhenger',
  'zhengsan',
  'zhengsi',
  'zhengwu',
  'zhengliu',
]
const otherKeys: SingleResultKeys[] = [
  'taiyi',
  'taier',
  'taisan',
  'taisi',
  'taiwu',
  'teweisan',
  'total',
]

const blueTextTypes = ['雙', '小']

const ballsCount = computed(() => {
  if (gameStore.currentGameInfo) {
    return gameStore.currentGameInfo.data?.option?.result?.general ?? 6
  }
  return props.gameFilterId === 'LOTTO539' ? 5 : 6
})

const specialBallsCount = computed(() => {
  if (gameStore.currentGameInfo) {
    return gameStore.currentGameInfo.data?.option?.result?.special ?? 1
  }
  return 1
})

const generalBallColumns = (gameResult: GameResult) => {
  if (gameResult.result?.general) {
    return gameResult.result.general
  }

  return Array.from({ length: ballsCount.value }, () => null)
}

const specialBallColumns = (gameResult: GameResult) => {
  if (gameResult.result?.special) {
    return gameResult.result.special
  }

  return Array.from({ length: specialBallsCount.value }, () => null)
}

onMounted(() => {
  gameStore.getGamesFromWs()
})
</script>
<template>
  <ViewScrollBar class="max-h-[550px] overflow-auto">
    {{}}
    <table class="table table-sm w-[1350px]">
      <thead class="bg-bw-100">
        <tr class="border-none text-txt-card-tit">
          <th
            class="sticky left-0 top-0 z-[1] w-[80px] bg-bw-100 text-center text-[13px] font-[500]"
          >
            {{ $t('gameResults.spans') }}
          </th>
          <th
            class="sticky left-[80px] top-0 z-[1] w-[80px] bg-bw-100 text-center font-noto-sans-tc text-[13px] font-[500]"
          >
            {{ $t('gameResults.openTime') }}
          </th>

          <th
            v-for="item in ballsCount"
            :key="item"
            class="sticky top-0 z-[1] w-[54px] min-w-[54px] bg-bw-100 px-0 text-center text-[13px] font-[500]"
            :style="{ left: `${162 + 54 * (item - 1)}px` }"
          >
            {{ $t(`gameResults.ball${item}`) }}
          </th>
          <th
            v-for="item in specialBallsCount"
            :key="item"
            class="sticky top-0 z-[1] w-[54px] min-w-[54px] bg-bw-100 px-0 text-center text-[13px] font-[500]"
            :style="{ left: `${162 + 54 * (ballsCount + item - 1)}px` }"
          >
            {{ $t('gameResults.tema') }}
          </th>
          <th
            v-for="title in gameHistoryDetailTitleMap"
            :key="title"
            class="sticky top-0 z-[0] w-[54px] max-w-[54px] bg-bw-100 px-0 text-center text-[13px] font-[500]"
          >
            {{ $t(title) }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="spanInfo in gameStore.gameResults" :key="spanInfo.id" class="group h-[52px]">
          <td
            class="sticky left-0 w-[80px] bg-white py-[5px] group-hover:bg-txt-attention-lightest"
          >
            <div class="px-1 font-[arial] font-bold text-txt-card-tit">{{ spanInfo.code }}</div>
          </td>
          <td
            class="sticky left-[80px] z-[1] w-[80px] bg-white px-[10px] text-center font-roboto text-[12px] text-txt-card-base group-hover:bg-txt-attention-lightest"
          >
            <div v-if="spanInfo.claimed_at_1" class="flex flex-col items-center justify-center">
              <div class="w-[61px]">
                {{ dayjs(spanInfo.claimed_at_1).format('YYYY-MM-DD') }}
              </div>
              <div>
                {{ dayjs(spanInfo.claimed_at_1).format('HH:mm:ss') }}
              </div>
            </div>
          </td>
          <td
            v-for="(ball, index) in generalBallColumns(spanInfo)"
            :key="index"
            class="sticky bg-white px-[10px] py-[5px] group-hover:bg-txt-attention-lightest"
            :style="{ left: `${162 + 54 * (index as number)}px` }"
          >
            <div class="flex flex-col items-center px-[5px]">
              <div
                v-if="ball"
                :class="[
                  'flex h-[24px] w-[24px] items-center justify-center rounded-full font-montserrat text-[15px] font-bold text-white',
                  `bg-wave-${getBallColorByNumber(parseInt(ball, 10))}`,
                ]"
              >
                {{ padLeadingZero(ball, 2) }}
              </div>
              <div
                v-else
                class="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-bw-600"
                :class="{
                  'mb-[18px]': generalBallColumns(spanInfo).filter((item) => item).length !== 0,
                }"
              >
                <img
                  class="h-[18px] w-[18px]"
                  src="@/assets/images/question-mark-icon.svg"
                  alt="question-mark"
                />
              </div>
              <div v-if="ball" class="font-noto-sans-tc text-[12px] text-txt-card-tit">
                {{ $t(`zodiac.${getZodiacByNumber(parseInt(ball, 10))}`) }}
              </div>
            </div>
          </td>
          <td
            class="sticky w-[54px] !border-r-[2px] !border-r-bw-300 bg-[#EEF4FF] px-[10px] py-[5px] group-hover:bg-txt-attention-lightest"
            :style="{ left: `${162 + 54 * ballsCount}px` }"
          >
            <div
              v-for="(ball, index) in specialBallColumns(spanInfo)"
              :key="index"
              class="flex flex-col items-center justify-center px-[5px]"
            >
              <div
                v-if="ball"
                :class="[
                  'flex h-[24px] w-[24px] items-center justify-center rounded-full font-montserrat text-[15px] font-bold text-white',
                  `bg-wave-${getBallColorByNumber(parseInt(ball, 10))}`,
                ]"
              >
                {{ padLeadingZero(ball, 2) }}
              </div>
              <div
                v-else
                class="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-bw-600"
              >
                <img
                  class="h-[18px] w-[18px]"
                  src="@/assets/images/question-mark-icon.svg"
                  alt="question-mark"
                />
              </div>
              <div v-if="ball" class="font-noto-sans-tc text-[12px] text-txt-card-tit">
                {{ $t(`zodiac.${getZodiacByNumber(parseInt(ball, 10))}`) }}
              </div>
            </div>
          </td>
          <td
            v-for="titleKey in Object.keys(gameHistoryDetailTitleMap)"
            :key="titleKey"
            class="max-w-[54px] px-0 group-hover:bg-txt-attention-lightest"
          >
            <div
              v-if="zhengKeys.includes(titleKey as DoubleResultKeys)"
              class="flex justify-center"
            >
              <div
                v-for="(item, index) in spanInfo.result?.[titleKey as DoubleResultKeys] || []"
                :key="item"
                :class="[
                  'flex items-center text-[15px] font-[700]',
                  blueTextTypes.includes(item) ? 'text-wave-blue' : 'text-txt-attention',
                ]"
              >
                {{ item }}
                <div v-if="index === 0" class="text-bw-300">&nbsp;/&nbsp;</div>
              </div>
            </div>
            <div
              v-else-if="otherKeys.includes(titleKey as SingleResultKeys)"
              class="flex justify-center text-[13px] font-[500] text-txt-card-base"
            >
              {{ spanInfo.result?.[titleKey as SingleResultKeys] }}
            </div>
            <div
              v-else
              :class="[
                'text-center text-[15px] font-[700]',
                blueTextTypes.includes(spanInfo.result?.[titleKey as TemaResultKeys] as string)
                  ? 'text-wave-blue'
                  : 'text-txt-attention',
              ]"
            >
              {{ spanInfo.result?.[titleKey as TemaResultKeys] }}
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </ViewScrollBar>
</template>

<style lang="scss" scoped>
.table {
  border-collapse: separate;
  border-spacing: 0;

  tr {
    border-bottom-color: #ececec;
  }

  td {
    border: 1px solid #ececec;
    background-clip: padding-box;
  }
}
</style>
