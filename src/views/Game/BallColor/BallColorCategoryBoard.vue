<script setup lang="ts">
import { ballColorSets } from '@/utils/constants'
import { padLeadingZero } from '@/utils/numbers'
import type { ColorCategory } from '@/types'
import BetActions from '@/components/BetActions'
import { useGameStore } from '@/stores'
import BallColorTypeList from './BallColorTypeList.vue'

const gameStore = useGameStore()
const { clearBallColorBets } = gameStore

const colorCategories: Record<string, ColorCategory> = {
  blue: {
    all: Array.from(ballColorSets.blue),
    bigSmall: {
      big: Array.from(ballColorSets.blue).filter((ball) => ball >= 25),
      small: Array.from(ballColorSets.blue).filter((ball) => ball < 25),
    },
    oddEven: {
      odd: Array.from(ballColorSets.blue).filter((ball) => ball % 2 !== 0),
      even: Array.from(ballColorSets.blue).filter((ball) => ball % 2 === 0),
    },
    multiple: {
      bigOdd: Array.from(ballColorSets.blue).filter((ball) => ball >= 25 && ball % 2 !== 0),
      bigEven: Array.from(ballColorSets.blue).filter((ball) => ball >= 25 && ball % 2 === 0),
      smallOdd: Array.from(ballColorSets.blue).filter((ball) => ball < 25 && ball % 2 !== 0),
      smallEven: Array.from(ballColorSets.blue).filter((ball) => ball < 25 && ball % 2 === 0),
    },
  },
  red: {
    all: Array.from(ballColorSets.red),
    bigSmall: {
      big: Array.from(ballColorSets.red).filter((ball) => ball >= 25),
      small: Array.from(ballColorSets.red).filter((ball) => ball < 25),
    },
    oddEven: {
      odd: Array.from(ballColorSets.red).filter((ball) => ball % 2 !== 0),
      even: Array.from(ballColorSets.red).filter((ball) => ball % 2 === 0),
    },
    multiple: {
      bigOdd: Array.from(ballColorSets.red).filter((ball) => ball >= 25 && ball % 2 !== 0),
      bigEven: Array.from(ballColorSets.red).filter((ball) => ball >= 25 && ball % 2 === 0),
      smallOdd: Array.from(ballColorSets.red).filter((ball) => ball < 25 && ball % 2 !== 0),
      smallEven: Array.from(ballColorSets.red).filter((ball) => ball < 25 && ball % 2 === 0),
    },
  },

  green: {
    all: Array.from(ballColorSets.green),
    bigSmall: {
      big: Array.from(ballColorSets.green).filter((ball) => ball >= 25),
      small: Array.from(ballColorSets.green).filter((ball) => ball < 25),
    },
    oddEven: {
      odd: Array.from(ballColorSets.green).filter((ball) => ball % 2 !== 0),
      even: Array.from(ballColorSets.green).filter((ball) => ball % 2 === 0),
    },
    multiple: {
      bigOdd: Array.from(ballColorSets.green).filter((ball) => ball >= 25 && ball % 2 !== 0),
      bigEven: Array.from(ballColorSets.green).filter((ball) => ball >= 25 && ball % 2 === 0),
      smallOdd: Array.from(ballColorSets.green).filter((ball) => ball < 25 && ball % 2 !== 0),
      smallEven: Array.from(ballColorSets.green).filter((ball) => ball < 25 && ball % 2 === 0),
    },
  },
}

const handleClearBallColorBets = () => {
  clearBallColorBets()
}

const handleTestConfirmBet = () => {
  console.log('handleTestConfirmBet')
}
</script>
<template>
  <div class="min-w-[250px] font-noto-sans-tc text-txt-base">
    <div class="flex items-center justify-start rounded-t-[20px] bg-bw-800 px-4 py-[8px]">
      <span class="text-[14px] font-[700] leading-[23px] text-white">
        {{ $t('ballColor.betTypeTitle') }}
      </span>
    </div>
    <div class="overflow-hidden rounded-b-[20px] bg-bw-100 shadow-md">
      <div class="base max-h-[607px] overflow-y-auto bg-white p-4">
        <div class="space-y-4">
          <div v-for="(color, colorKey) in colorCategories" :key="colorKey">
            <h2 class="mb-2 font-bold" :class="`text-wave-${colorKey}`">
              {{ $t(`ballColor.${colorKey}`) }}
            </h2>
            <div class="mb-8 grid grid-cols-8 gap-[10px]">
              <div
                v-for="ball in color.all"
                :key="ball"
                :class="`bg-wave-${colorKey}`"
                class="flex h-[24px] w-[24px] items-center justify-center rounded-full p-[3px] pb-[6px] text-sm font-bold text-white"
              >
                {{ padLeadingZero(ball, 2) }}
              </div>
            </div>
          </div>

          <BallColorTypeList :colorCategories="colorCategories" :betType="'bigSmall'" />
          <BallColorTypeList :colorCategories="colorCategories" :betType="'oddEven'" />
          <BallColorTypeList :colorCategories="colorCategories" :betType="'multiple'" />
        </div>
      </div>

      <!-- 按钮 -->
      <div class="flex items-center justify-center bg-bw-100 px-[10px] py-[8px]">
        <BetActions
          @clearAll="handleClearBallColorBets"
          @placeBet="handleTestConfirmBet"
          clearAllClass="w-[102px]"
          placeBetClass="w-[102px]"
        />
      </div>
    </div>
  </div>
</template>
