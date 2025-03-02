<script setup lang="ts">
import { computed } from 'vue'
import dayjs from 'dayjs'

import { useGameStore } from '@/stores'
import { getGameHistoryDetailTitleMap } from '@/utils/constants'
import { getBallColorByNumber, getZodiacByNumber } from '@/utils/game'
import { padLeadingZero } from '@/utils/numbers'
import ViewScrollBar from '@/components/ViewScrollBar'

interface GameResult {
  span: string
  openTime: string
  result: Record<string, number | string | string[] | number[]>
}

const gameStore = useGameStore()

const ballType = computed(() => {
  return gameStore.currentGameId === 'LOTTO539' ? 5 : 6
})

const zhengKeys = ['zhengyi', 'zhenger', 'zhengsan', 'zhengsi', 'zhengwu', 'zhengliu']
const blueTextTypes = ['雙', '小']
const otherKeys = ['taiyi', 'taier', 'taisan', 'taisi', 'taiwu', 'teweisan', 'total']

const dataSource: Array<GameResult> = [
  {
    span: 'A24045',
    openTime: '2025-03-01 10:00:00',
    result: {
      general: [1, 2, 3, 4, 20, 31],
      special: [15],
      tedanshuang: '雙',
      tedaxiao: '小',
      zhengyi: ['雙', '大'],
      zhenger: ['雙', '小'],
      zhengsan: ['單', '小'],
      zhengsi: ['雙', '小'],
      zhengwu: ['雙', '小'],
      zhengliu: ['雙', '小'],
      taiyi: '56',
      taier: '60',
      taisan: '12',
      taisi: '12',
      taiwu: '28',
      teweisan: '012',
      total: '109',
    },
  },
  {
    span: 'A24044',
    openTime: '2025-03-01 10:00:00',
    result: {
      general: [12, 17, 23, 34, 45, 48],
      special: [20],
      taihao: [1, 2, 4, 6],
      tedanshuang: '雙',
      tedaxiao: '小',
      zhengyi: ['雙', '大'],
      zhenger: ['雙', '小'],
      zhengsan: ['單', '小'],
      zhengsi: ['雙', '小'],
      zhengwu: ['雙', '小'],
      zhengliu: ['雙', '小'],
      taiyi: '56',
      taier: '60',
      taisan: '12',
      taisi: '12',
      taiwu: '28',
      teweisan: '012',
      total: '109',
    },
  },
  {
    span: 'A24043',
    openTime: '2025-03-01 10:00:00',
    result: {
      general: [5, 6, 7, 18, 29, 35],
      special: [6],
      tedanshuang: '雙',
      tedaxiao: '小',
      zhengyi: ['雙', '大'],
      zhenger: ['雙', '小'],
      zhengsan: ['單', '小'],
      zhengsi: ['雙', '小'],
      zhengwu: ['雙', '小'],
      zhengliu: ['雙', '小'],
      taiyi: '56',
      taier: '60',
      taisan: '12',
      taisi: '12',
      taiwu: '28',
      teweisan: '012',
      total: '109',
    },
  },
  {
    span: 'A24043',
    openTime: '2025-03-01 10:00:00',
    result: {
      general: [5, 6, 7, 18, 29, 35],
      special: [6],
      tedanshuang: '雙',
      tedaxiao: '小',
      zhengyi: ['雙', '大'],
      zhenger: ['雙', '小'],
      zhengsan: ['單', '小'],
      zhengsi: ['雙', '小'],
      zhengwu: ['雙', '小'],
      zhengliu: ['雙', '小'],
      taiyi: '56',
      taier: '60',
      taisan: '12',
      taisi: '12',
      taiwu: '28',
      teweisan: '012',
      total: '109',
    },
  },
  {
    span: 'A24043',
    openTime: '2025-03-01 10:00:00',
    result: {
      general: [5, 6, 7, 18, 29, 35],
      special: [6],
      tedanshuang: '雙',
      tedaxiao: '小',
      zhengyi: ['雙', '大'],
      zhenger: ['雙', '小'],
      zhengsan: ['單', '小'],
      zhengsi: ['雙', '小'],
      zhengwu: ['雙', '小'],
      zhengliu: ['雙', '小'],
      taiyi: '56',
      taier: '60',
      taisan: '12',
      taisi: '12',
      taiwu: '28',
      teweisan: '012',
      total: '109',
    },
  },
  {
    span: 'A24043',
    openTime: '2025-03-01 10:00:00',
    result: {
      general: [5, 6, 7, 18, 29, 35],
      special: [6],
      tedanshuang: '雙',
      tedaxiao: '小',
      zhengyi: ['雙', '大'],
      zhenger: ['雙', '小'],
      zhengsan: ['單', '小'],
      zhengsi: ['雙', '小'],
      zhengwu: ['雙', '小'],
      zhengliu: ['雙', '小'],
      taiyi: '56',
      taier: '60',
      taisan: '12',
      taisi: '12',
      taiwu: '28',
      teweisan: '012',
      total: '109',
    },
  },
  {
    span: 'A24043',
    openTime: '2025-03-01 10:00:00',
    result: {
      general: [5, 6, 7, 18, 29, 35],
      special: [6],
      tedanshuang: '雙',
      tedaxiao: '小',
      zhengyi: ['雙', '大'],
      zhenger: ['雙', '小'],
      zhengsan: ['單', '小'],
      zhengsi: ['雙', '小'],
      zhengwu: ['雙', '小'],
      zhengliu: ['雙', '小'],
      taiyi: '56',
      taier: '60',
      taisan: '12',
      taisi: '12',
      taiwu: '28',
      teweisan: '012',
      total: '109',
    },
  },
  {
    span: 'A24043',
    openTime: '2025-03-01 10:00:00',
    result: {
      general: [5, 6, 7, 18, 29, 35],
      special: [6],
      tedanshuang: '雙',
      tedaxiao: '小',
      zhengyi: ['雙', '大'],
      zhenger: ['雙', '小'],
      zhengsan: ['單', '小'],
      zhengsi: ['雙', '小'],
      zhengwu: ['雙', '小'],
      zhengliu: ['雙', '小'],
      taiyi: '56',
      taier: '60',
      taisan: '12',
      taisi: '12',
      taiwu: '28',
      teweisan: '012',
      total: '109',
    },
  },
  {
    span: 'A24043',
    openTime: '2025-03-01 10:00:00',
    result: {
      general: [5, 6, 7, 18, 29, 35],
      special: [6],
      tedanshuang: '雙',
      tedaxiao: '小',
      zhengyi: ['雙', '大'],
      zhenger: ['雙', '小'],
      zhengsan: ['單', '小'],
      zhengsi: ['雙', '小'],
      zhengwu: ['雙', '小'],
      zhengliu: ['雙', '小'],
      taiyi: '56',
      taier: '60',
      taisan: '12',
      taisi: '12',
      taiwu: '28',
      teweisan: '012',
      total: '109',
    },
  },
  {
    span: 'A24043',
    openTime: '2025-03-01 10:00:00',
    result: {
      general: [5, 6, 7, 18, 29, 35],
      special: [6],
      tedanshuang: '雙',
      tedaxiao: '小',
      zhengyi: ['雙', '大'],
      zhenger: ['雙', '小'],
      zhengsan: ['單', '小'],
      zhengsi: ['雙', '小'],
      zhengwu: ['雙', '小'],
      zhengliu: ['雙', '小'],
      taiyi: '56',
      taier: '60',
      taisan: '12',
      taisi: '12',
      taiwu: '28',
      teweisan: '012',
      total: '109',
    },
  },

  {
    span: 'A24043',
    openTime: '2025-03-01 10:00:00',
    result: {
      general: [5, 6, 7, 18, 29, 35],
      special: [6],
      tedanshuang: '雙',
      tedaxiao: '小',
      zhengyi: ['雙', '大'],
      zhenger: ['雙', '小'],
      zhengsan: ['單', '小'],
      zhengsi: ['雙', '小'],
      zhengwu: ['雙', '小'],
      zhengliu: ['雙', '小'],
      taiyi: '56',
      taier: '60',
      taisan: '12',
      taisi: '12',
      taiwu: '28',
      teweisan: '012',
      total: '109',
    },
  },
  {
    span: 'A24043',
    openTime: '2025-03-01 10:00:00',
    result: {
      general: [5, 6, 7, 18, 29, 35],
      special: [6],
      tedanshuang: '雙',
      tedaxiao: '小',
      zhengyi: ['雙', '大'],
      zhenger: ['雙', '小'],
      zhengsan: ['單', '小'],
      zhengsi: ['雙', '小'],
      zhengwu: ['雙', '小'],
      zhengliu: ['雙', '小'],
      taiyi: '56',
      taier: '60',
      taisan: '12',
      taisi: '12',
      taiwu: '28',
      teweisan: '012',
      total: '109',
    },
  },
  {
    span: 'A24043',
    openTime: '2025-03-01 10:00:00',
    result: {
      general: [5, 6, 7, 18, 29, 35],
      special: [6],
      tedanshuang: '雙',
      tedaxiao: '小',
      zhengyi: ['雙', '大'],
      zhenger: ['雙', '小'],
      zhengsan: ['單', '小'],
      zhengsi: ['雙', '小'],
      zhengwu: ['雙', '小'],
      zhengliu: ['雙', '小'],
      taiyi: '56',
      taier: '60',
      taisan: '12',
      taisi: '12',
      taiwu: '28',
      teweisan: '012',
      total: '109',
    },
  },
  {
    span: 'A24043',
    openTime: '2025-03-01 10:00:00',
    result: {
      general: [5, 6, 7, 18, 29, 35],
      special: [6],
      tedanshuang: '雙',
      tedaxiao: '小',
      zhengyi: ['雙', '大'],
      zhenger: ['雙', '小'],
      zhengsan: ['單', '小'],
      zhengsi: ['雙', '小'],
      zhengwu: ['雙', '小'],
      zhengliu: ['雙', '小'],
      taiyi: '56',
      taier: '60',
      taisan: '12',
      taisi: '12',
      taiwu: '28',
      teweisan: '012',
      total: '109',
    },
  },
  {
    span: 'A24043',
    openTime: '2025-03-01 10:00:00',
    result: {
      general: [5, 6, 7, 18, 29, 35],
      special: [6],
      tedanshuang: '雙',
      tedaxiao: '小',
      zhengyi: ['雙', '大'],
      zhenger: ['雙', '小'],
      zhengsan: ['單', '小'],
      zhengsi: ['雙', '小'],
      zhengwu: ['雙', '小'],
      zhengliu: ['雙', '小'],
      taiyi: '56',
      taier: '60',
      taisan: '12',
      taisi: '12',
      taiwu: '28',
      teweisan: '012',
      total: '109',
    },
  },
]
</script>
<template>
  <ViewScrollBar class="max-h-[550px] overflow-auto">
    <table class="table table-sm w-[1360px]">
      <thead class="bg-bw-100">
        <tr class="border-none text-txt-card-tit">
          <th
            class="th-header sticky left-0 top-0 z-[1] w-[80px] bg-bw-100 text-center text-[13px] font-[500]"
          >
            {{ $t('gameResults.spans') }}
          </th>
          <th
            class="th-header sticky left-[80px] top-0 z-[1] w-[80px] bg-bw-100 text-center font-noto-sans-tc text-[13px] font-[500]"
          >
            {{ $t('gameResults.openTime') }}
          </th>

          <th
            v-for="item in ballType"
            :key="item"
            class="th-header sticky top-0 z-[1] w-[54px] min-w-[54px] bg-bw-100 px-0 text-center text-[13px] font-[500]"
            :style="{ left: `${162 + 54 * (item - 1)}px` }"
          >
            {{ $t(`gameResults.ball${item}`) }}
          </th>
          <th
            class="th-header sticky top-0 z-[1] w-[54px] min-w-[54px] bg-bw-100 px-0 text-center text-[13px] font-[500]"
            :style="{ left: `${162 + 54 * ballType}px` }"
          >
            {{ $t('gameResults.tema') }}
          </th>
          <th
            v-for="item in getGameHistoryDetailTitleMap()"
            :key="item"
            class="w-[54px] max-w-[54px] px-0 text-center text-[13px] font-[500]"
          >
            {{ item }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="spanInfo in dataSource" :key="spanInfo.span" class="group h-[52px]">
          <td
            class="sticky left-0 w-[80px] bg-white py-[5px] group-hover:bg-txt-attention-lightest"
          >
            <div class="px-1 font-[arial] font-bold text-txt-card-tit">{{ spanInfo.span }}</div>
          </td>
          <td
            class="sticky left-[80px] w-[80px] bg-white px-[10px] text-center font-roboto text-[12px] text-txt-card-base group-hover:bg-txt-attention-lightest"
          >
            <div class="flex flex-col items-center justify-center">
              <div class="w-[61px]">
                {{ dayjs(spanInfo.openTime).format('YYYY-MM-DD') }}
              </div>
              <div>
                {{ dayjs(spanInfo.openTime).format('HH:mm:ss') }}
              </div>
            </div>
          </td>
          <td
            v-for="(ball, index) in spanInfo.result.general"
            :key="ball"
            class="sticky bg-white px-[10px] py-[5px] group-hover:bg-txt-attention-lightest"
            :style="{ left: `${162 + 54 * index}px` }"
          >
            <div class="flex flex-col items-center px-[5px]">
              <div
                :class="[
                  'flex h-[24px] w-[24px] items-center justify-center rounded-full font-montserrat text-[15px] font-bold text-white',
                  `bg-wave-${getBallColorByNumber(ball as number)}`,
                ]"
              >
                {{ padLeadingZero(ball, 2) }}
              </div>
              <div class="font-noto-sans-tc text-[12px] text-txt-card-tit">
                {{ $t(`zodiac.${getZodiacByNumber(ball as number)}`) }}
              </div>
            </div>
          </td>
          <td
            class="sticky w-[54px] !border-r-[2px] !border-r-bw-300 bg-[#EEF4FF] px-[10px] py-[5px] group-hover:bg-txt-attention-lightest"
            :style="{ left: `${162 + 54 * ballType}px` }"
          >
            <div
              v-for="ball in spanInfo.result.special"
              :key="ball"
              class="flex flex-col items-center justify-center px-[5px]"
            >
              <div
                :class="[
                  'flex h-[24px] w-[24px] items-center justify-center rounded-full font-montserrat text-[15px] font-bold text-white',
                  `bg-wave-${getBallColorByNumber(ball as number)}`,
                ]"
              >
                {{ padLeadingZero(ball, 2) }}
              </div>
              <div class="font-noto-sans-tc text-[12px] text-txt-card-tit">
                {{ $t(`zodiac.${getZodiacByNumber(ball as number)}`) }}
              </div>
            </div>
          </td>
          <td
            v-for="titleKey in Object.keys(getGameHistoryDetailTitleMap())"
            :key="titleKey"
            class="max-w-[54px] px-0 group-hover:bg-txt-attention-lightest"
          >
            <div v-if="zhengKeys.includes(titleKey)" class="flex justify-center">
              <div
                v-for="(item, index) in spanInfo.result[titleKey] as string[]"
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
              v-else-if="otherKeys.includes(titleKey)"
              class="flex justify-center text-[13px] font-[500] text-txt-card-base"
            >
              {{ spanInfo.result[titleKey] }}
            </div>
            <div
              v-else
              :class="[
                'text-center text-[15px] font-[700]',
                blueTextTypes.includes(spanInfo.result[titleKey] as string)
                  ? 'text-wave-blue'
                  : 'text-txt-attention',
              ]"
            >
              {{ spanInfo.result[titleKey] }}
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
