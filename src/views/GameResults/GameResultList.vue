<script setup lang="ts">
import { toRef } from 'vue'
import dayjs from 'dayjs'

import ViewScrollBar from '@/components/ViewScrollBar'
import EmptyResultsIcon from '@/assets/images/empty-results-icon.svg'
import { useGameResults } from '@/composables/useGameResults'
import GameBall from './GameBall.vue'

const props = defineProps<{
  gameFilterId: string
}>()

const gameFilterIdRef = toRef(() => props.gameFilterId)
const { currentBallCount, formattedGameResults, getEvenSmallClass, getGameResultColumnHeaders } =
  useGameResults(gameFilterIdRef)

const getLeftPosition = (index: number, offset = 0) => {
  return { left: `${162 + 54 * (index + offset)}px` }
}
</script>
<template>
  <ViewScrollBar class="max-h-[550px] overflow-auto">
    <table class="table table-sm w-[1350px]">
      <thead class="bg-bw-100">
        <tr class="border-none text-[13px] text-txt-card-tit">
          <th class="sticky left-0 top-0 z-[1] w-[80px] bg-bw-100 text-center font-medium">
            {{ $t('gameResults.spans') }}
          </th>
          <th
            class="sticky left-[80px] top-0 z-[1] w-[80px] bg-bw-100 text-center font-noto-sans-tc font-medium"
          >
            {{ $t('gameResults.openTime') }}
          </th>

          <th
            v-for="item in currentBallCount.general"
            :key="item"
            class="sticky top-0 z-[1] w-[54px] min-w-[54px] bg-bw-100 px-0 text-center font-medium"
            :style="getLeftPosition(item - 1)"
          >
            {{ $t(`gameResults.ball${item}`) }}
          </th>
          <th
            v-for="item in currentBallCount.special"
            :key="item"
            class="sticky top-0 z-[1] w-[54px] min-w-[54px] bg-bw-100 px-0 text-center font-medium"
            :style="getLeftPosition(currentBallCount.general + item - 1)"
          >
            {{ $t('gameResults.tema') }}
          </th>
          <th
            v-for="title in getGameResultColumnHeaders"
            :key="title"
            class="sticky top-0 z-[0] w-[54px] max-w-[54px] bg-bw-100 px-0 text-center font-medium"
          >
            {{ $t(title) }}
          </th>
        </tr>
      </thead>
      <tbody v-if="formattedGameResults.length > 0">
        <tr v-for="spanInfo in formattedGameResults" :key="spanInfo.id" class="group h-[52px]">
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
            v-for="(ballNumber, index) in spanInfo.result?.general"
            :key="index"
            class="sticky bg-white px-[10px] py-[5px] group-hover:bg-txt-attention-lightest"
            :style="getLeftPosition(index)"
          >
            <GameBall :number="ballNumber" />
          </td>
          <td
            v-for="(ballNumber, index) in spanInfo.result?.special"
            :key="index"
            class="sticky !border-r-[2px] !border-r-bw-300 bg-[#EEF4FF] px-[10px] py-[5px] group-hover:bg-txt-attention-lightest"
            :style="getLeftPosition(currentBallCount.general)"
          >
            <GameBall :number="ballNumber" />
          </td>
          <td class="max-w-[54px] px-0 group-hover:bg-txt-attention-lightest">
            <!-- 特單雙 -->
            <div
              :class="[
                'flex items-center justify-center text-[15px] font-[700]',
                getEvenSmallClass(spanInfo.result?.TEMA_OE?.[0] as string),
              ]"
            >
              {{
                spanInfo.result?.TEMA_OE?.[0]
                  ? $t(`gameResults.${spanInfo.result?.TEMA_OE?.[0]}`)
                  : ''
              }}
            </div>
          </td>
          <td class="max-w-[54px] px-0 group-hover:bg-txt-attention-lightest">
            <!-- 特大小 -->
            <div
              :class="[
                'flex items-center justify-center text-[15px] font-[700]',
                getEvenSmallClass(spanInfo.result?.TEMA_LS?.[0] as string),
              ]"
            >
              {{
                spanInfo.result?.TEMA_LS?.[0]
                  ? $t(`gameResults.${spanInfo.result?.TEMA_LS?.[0]}`)
                  : ''
              }}
            </div>
          </td>
          <td
            v-for="(item, index) in spanInfo.result?.ZHENGMA_OE"
            :key="index"
            class="max-w-[54px] px-0 group-hover:bg-txt-attention-lightest"
          >
            <!-- 正碼單雙大小由 ZHENGMA_OE, ZHENGMA_LS 決定 -->
            <div class="flex items-center justify-center text-[15px] font-[700]">
              <span :class="getEvenSmallClass(item)">
                {{ item ? $t(`gameResults.${item}`) : '' }}
              </span>
              <div v-if="spanInfo.result?.ZHENGMA_OE?.[0]" class="text-bw-300">&nbsp;/&nbsp;</div>
              <span :class="getEvenSmallClass(spanInfo.result?.ZHENGMA_LS?.[index] as string)">{{
                spanInfo.result?.ZHENGMA_LS?.[0]
                  ? $t(`gameResults.${spanInfo.result?.ZHENGMA_LS?.[index]}`)
                  : ''
              }}</span>
            </div>
          </td>
          <td
            v-for="(taihaoNumber, index) in spanInfo.result?.TAIHAO"
            :key="index"
            class="max-w-[54px] px-0 group-hover:bg-txt-attention-lightest"
          >
            <div
              class="flex items-center justify-center text-[13px] font-medium text-txt-card-base"
            >
              {{ taihaoNumber }}
            </div>
          </td>
          <td class="max-w-[54px] px-0 group-hover:bg-txt-attention-lightest">
            <div
              class="flex items-center justify-center text-[13px] font-medium text-txt-card-base"
            >
              {{ spanInfo.result?.TEWEI3 }}
            </div>
          </td>
          <td class="max-w-[54px] px-0 group-hover:bg-txt-attention-lightest">
            <div
              class="flex items-center justify-center text-[13px] font-medium text-txt-card-base"
            >
              {{ spanInfo.result?.NS || spanInfo.result?.TOTAL || '' }}
            </div>
          </td>
        </tr>
      </tbody>
      <tbody v-else>
        <tr>
          <td colspan="999" class="h-[400px] bg-white">
            <div class="flex items-center justify-center">
              <div class="text-center">
                <img :src="EmptyResultsIcon" />
                <div class="mt-1 text-xs font-bold text-txt-attention">
                  {{ $t('gameResults.emptyResults') }}
                </div>
              </div>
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
