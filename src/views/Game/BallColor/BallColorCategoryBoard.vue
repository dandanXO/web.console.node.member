<script setup lang="ts">
import { ballColorSets } from '@/utils/constants'
import BallColorTypeList from './BallColorTypeList.vue'
import type { ColorCategory } from './BallColorTypeList.vue'

const colorCategories: Record<string, ColorCategory> = {
  blue: {
    all: new Set(Array.from(ballColorSets.blue)),
    bigSmall: {
      big: new Set(Array.from(ballColorSets.blue).filter((ball) => ball >= 25)),
      small: new Set(Array.from(ballColorSets.blue).filter((ball) => ball < 25)),
    },
    oddEven: {
      odd: new Set(Array.from(ballColorSets.blue).filter((ball) => ball % 2 !== 0)),
      even: new Set(Array.from(ballColorSets.blue).filter((ball) => ball % 2 === 0)),
    },
    multiple: {
      bigOdd: new Set(
        Array.from(ballColorSets.blue).filter((ball) => ball >= 25 && ball % 2 !== 0),
      ),
      bigEven: new Set(
        Array.from(ballColorSets.blue).filter((ball) => ball >= 25 && ball % 2 === 0),
      ),
      smallOdd: new Set(
        Array.from(ballColorSets.blue).filter((ball) => ball < 25 && ball % 2 !== 0),
      ),
      smallEven: new Set(
        Array.from(ballColorSets.blue).filter((ball) => ball < 25 && ball % 2 === 0),
      ),
    },
  },
  red: {
    all: new Set(Array.from(ballColorSets.red)),
    bigSmall: {
      big: new Set(Array.from(ballColorSets.red).filter((ball) => ball >= 25)),
      small: new Set(Array.from(ballColorSets.red).filter((ball) => ball < 25)),
    },
    oddEven: {
      odd: new Set(Array.from(ballColorSets.red).filter((ball) => ball % 2 !== 0)),
      even: new Set(Array.from(ballColorSets.red).filter((ball) => ball % 2 === 0)),
    },
    multiple: {
      bigOdd: new Set(Array.from(ballColorSets.red).filter((ball) => ball >= 25 && ball % 2 !== 0)),
      bigEven: new Set(
        Array.from(ballColorSets.red).filter((ball) => ball >= 25 && ball % 2 === 0),
      ),
      smallOdd: new Set(
        Array.from(ballColorSets.red).filter((ball) => ball < 25 && ball % 2 !== 0),
      ),
      smallEven: new Set(
        Array.from(ballColorSets.red).filter((ball) => ball < 25 && ball % 2 === 0),
      ),
    },
  },

  green: {
    all: new Set(Array.from(ballColorSets.green)),
    bigSmall: {
      big: new Set(Array.from(ballColorSets.green).filter((ball) => ball >= 25)),
      small: new Set(Array.from(ballColorSets.green).filter((ball) => ball < 25)),
    },
    oddEven: {
      odd: new Set(Array.from(ballColorSets.green).filter((ball) => ball % 2 !== 0)),
      even: new Set(Array.from(ballColorSets.green).filter((ball) => ball % 2 === 0)),
    },
    multiple: {
      bigOdd: new Set(
        Array.from(ballColorSets.green).filter((ball) => ball >= 25 && ball % 2 !== 0),
      ),
      bigEven: new Set(
        Array.from(ballColorSets.green).filter((ball) => ball >= 25 && ball % 2 === 0),
      ),
      smallOdd: new Set(
        Array.from(ballColorSets.green).filter((ball) => ball < 25 && ball % 2 !== 0),
      ),
      smallEven: new Set(
        Array.from(ballColorSets.green).filter((ball) => ball < 25 && ball % 2 === 0),
      ),
    },
  },
}
</script>
<template>
  <div class="font-noto-sans-tc text-txt-base">
    <div class="flex items-center justify-start rounded-t-[20px] bg-bw-800 px-4 py-[8px]">
      <span class="text-[14px] font-[700] leading-[23px] text-white">
        {{ $t('ballColor.betTypeTitle') }}
      </span>
    </div>
    <div class="overflow-hidden rounded-b-[20px] bg-bw-100 shadow-md">
      <div class="base max-h-[608px] overflow-y-auto bg-white p-4">
        <div class="space-y-4">
          <div v-for="(color, colorKey) in colorCategories" :key="colorKey">
            <h2 class="mb-2 font-bold" :class="`text-wave-${colorKey}`">
              {{ $t(`ballColor.${colorKey}`) }}
            </h2>
            <div class="mb-8 grid grid-cols-8 gap-2">
              <div
                v-for="ball in color.all"
                :key="ball"
                :class="`bg-wave-${colorKey}`"
                class="flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold text-white"
              >
                {{ ball }}
              </div>
            </div>
          </div>

          <BallColorTypeList :colorCategories="colorCategories" :betType="'bigSmall'" />
          <BallColorTypeList :colorCategories="colorCategories" :betType="'oddEven'" />
          <BallColorTypeList :colorCategories="colorCategories" :betType="'multiple'" />
        </div>
      </div>

      <!-- 按钮 -->
      <div class="flex items-center justify-center bg-bw-100 p-2">
        <button
          class="tex-white mr-2 rounded-full bg-bw-300 px-4 py-1 text-sm font-bold text-white"
        >
          {{ $t('global.cancel') }}
        </button>
        <button class="rounded-full bg-main-700 px-4 py-1 text-sm font-bold text-white">
          {{ $t('global.submitBet') }}
        </button>
      </div>
    </div>
  </div>
</template>
