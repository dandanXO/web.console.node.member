<script setup lang="ts">
import { computed } from 'vue'
import dayjs from 'dayjs'

import { getGameHistoryDetailTitleMap } from '@/utils/constants'
import { useGameStore } from '@/stores'
import { getBallColorByNumber, getZodiacByNumber } from '@/utils/game'
import { padLeadingZero } from '@/utils/numbers'

export type GameResult = {
  span: string
  openTime: string
  gameId: string
  result: Record<string, string | string[]>
}

const gameStore = useGameStore()

const ballType = computed(() => {
  return gameStore.currentGameId === 'LOTTO539' ? 5 : 6
})

const zhengKeys = ['zhengyi', 'zhenger', 'zhengsan', 'zhengsi', 'zhengwu', 'zhengliu']
const blueTextTypes = ['雙', '小']
const otherKeys = ['taiyi', 'taier', 'taisan', 'taisi', 'taiwu', 'teweisan', 'total']

let dataSource: Array<GameResult> = [
  {
    span: 'A24045',
    openTime: '2025-03-01 10:00:00',
    gameId: 'LOTTOSIX',
    result: {
      general: ['1', '2', '3', '4', '20', '31'],
      special: ['15'],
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
    span: 'A24045',
    openTime: '2025-03-01 10:00:00',
    gameId: 'LOTTOSIX',
    result: {
      general: ['1', '2', '3', '4', '20', '31'],
      special: ['15'],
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

dataSource = [...dataSource, ...dataSource, ...dataSource, ...dataSource, ...dataSource]
</script>

<template>
  <div class="w-full flex-1 overflow-y-auto pb-[60px] pt-[14px]">
    <div class="flex w-full flex-col items-center justify-center">
      <div class="pb-[5px] font-poppins text-[17px] font-[600] text-[#ffec87]">
        {{ $t('gameNav.gameResults') }}
      </div>
      <div class="w-full overflow-x-auto">
        <table class="table table-xs relative w-[calc(100vw+432px)]">
          <thead>
            <tr
              class="sticky top-0 h-[30px] border-b-[3px] border-b-[#FFEC87] bg-[#646464] font-noto-sans-tc text-[12px] font-[500] text-white"
            >
              <th
                class="sticky left-0 top-0 z-[2] w-[92px] min-w-[92px] bg-[#646464] py-[6px] pl-[8px] pr-[5px]"
              >
                <div class="relative flex items-center">
                  {{ $t('gameResults.spans') }}
                  <img
                    class="ml-auto h-[14px] w-[14px]"
                    src="@/assets/images/mobile/arrow-right-active-icon.svg"
                  />
                  <div class="absolute right-[-5px] top-[-6px] h-[30px] w-[2px] bg-[#909090]"></div>
                </div>
              </th>
              <th class="sticky top-0 z-[1] w-[69px] min-w-[69px] bg-[#646464] text-center">
                {{ $t('gameResults.openTime') }}
              </th>
              <th
                class="sticky top-0 z-[1] min-w-[221px] bg-[#646464] text-center"
                style="width: calc(100vw - 161px); min-width: calc(100vw - 161px)"
              >
                開球結果
              </th>
              <th
                v-for="item in getGameHistoryDetailTitleMap()"
                :key="item"
                class="sticky top-0 z-[1] w-[54px] min-w-[54px] bg-[#646464] px-0 text-center text-[13px] font-[500]"
              >
                {{ item }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in dataSource" :key="item.span">
              <td
                class="sticky left-0 z-[2] w-[92px] min-w-[92px] border-r-2 border-r-[#494949] bg-bw-800"
              >
                <div class="flex flex-col items-center">
                  <span class="font-[500]">{{ $t(`games.${item.gameId}`) }}</span>
                  <div class="font-[700] text-[#FDFFAB]">
                    {{ item.span }}
                    <span class="font-[500] text-white">{{ $t('gameResults.span') }}</span>
                  </div>
                </div>
                <div class="absolute right-[0px] top-[0] h-[58px] w-[2px] bg-[#909090]"></div>
              </td>
              <td class="border-r-2 border-r-[#494949] px-[5px]">
                <div
                  class="flex flex-col items-center justify-center font-roboto text-[11px] text-bw-300"
                >
                  <span>{{ dayjs(item.openTime).format('YYYY-MM-DD') }}</span>

                  <span>{{ dayjs(item.openTime).format('HH:mm:ss') }}</span>
                </div>
              </td>
              <td class="px-0">
                <div class="flex items-center">
                  <div
                    v-for="ball in item.result.general"
                    :key="ball"
                    class="flex flex-col items-center px-[5px]"
                  >
                    <div
                      :class="[
                        'flex h-[18px] w-[19px] items-center justify-center rounded-full px-[1px] py-[3px] font-arial-black text-[12px] font-[900] text-white',
                        `bg-wave-${getBallColorByNumber(parseInt(ball, 10))}`,
                      ]"
                    >
                      {{ padLeadingZero(ball, 2) }}
                    </div>
                    <div class="font-noto-sans-tc text-[12px] font-[400] text-white">
                      {{ $t(`zodiac.${getZodiacByNumber(parseInt(ball, 10))}`) }}
                    </div>
                  </div>
                  <div class="mx-[10px] h-[35px] w-[1px] bg-[#E8E8E8] opacity-30"></div>
                  <div class="flex flex-col items-center px-[5px]">
                    <div
                      :class="[
                        'flex h-[18px] w-[19px] items-center justify-center rounded-full px-[1px] py-[3px] font-arial-black text-[12px] font-[900] text-white',
                        `bg-wave-${getBallColorByNumber(parseInt(item.result.special[0], 10))}`,
                      ]"
                    >
                      {{ padLeadingZero(item.result.special[0], 2) }}
                    </div>
                    <div class="font-noto-sans-tc text-[12px] font-[400] text-txt-attention-normal">
                      {{ $t(`zodiac.${getZodiacByNumber(parseInt(item.result.special[0], 10))}`) }}
                    </div>
                  </div>
                </div>
              </td>
              <td v-for="titleKey in Object.keys(getGameHistoryDetailTitleMap())" :key="titleKey">
                <div class="flex items-center">
                  <span>{{ item.result[titleKey] }}</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.table tbody tr {
  color: #fff;
  border-bottom: 1px solid #494949;
  @apply bg-bw-800;
  td {
    padding-top: 12px;
  }
}
</style>
