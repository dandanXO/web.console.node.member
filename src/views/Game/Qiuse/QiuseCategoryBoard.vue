<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useGameStore } from '@/stores'
import { padLeadingZero } from '@/utils/numbers'
import { type ColorCategory } from '@/types'
import QiuseTypeList from './QiuseTypeList.vue'

const gameStore = useGameStore()
const { qiuseSets, isCurrentGameWith39NumbersCount } = storeToRefs(gameStore)

// Dynamic threshold for big/small based on game type
const bigSmallThreshold = computed(() => {
  return isCurrentGameWith39NumbersCount.value ? 20 : 25
})

const colorCategories = computed<Record<string, ColorCategory>>(() => ({
  blue: {
    all: Array.from(qiuseSets.value.blue),
    bigSmall: {
      big: Array.from(qiuseSets.value.blue).filter((ball) => ball >= bigSmallThreshold.value),
      small: Array.from(qiuseSets.value.blue).filter((ball) => ball < bigSmallThreshold.value),
    },
    oddEven: {
      odd: Array.from(qiuseSets.value.blue).filter((ball) => ball % 2 !== 0),
      even: Array.from(qiuseSets.value.blue).filter((ball) => ball % 2 === 0),
    },
    multiple: {
      bigOdd: Array.from(qiuseSets.value.blue).filter(
        (ball) => ball >= bigSmallThreshold.value && ball % 2 !== 0,
      ),
      bigEven: Array.from(qiuseSets.value.blue).filter(
        (ball) => ball >= bigSmallThreshold.value && ball % 2 === 0,
      ),
      smallOdd: Array.from(qiuseSets.value.blue).filter(
        (ball) => ball < bigSmallThreshold.value && ball % 2 !== 0,
      ),
      smallEven: Array.from(qiuseSets.value.blue).filter(
        (ball) => ball < bigSmallThreshold.value && ball % 2 === 0,
      ),
    },
  },
  red: {
    all: Array.from(qiuseSets.value.red),
    bigSmall: {
      big: Array.from(qiuseSets.value.red).filter((ball) => ball >= bigSmallThreshold.value),
      small: Array.from(qiuseSets.value.red).filter((ball) => ball < bigSmallThreshold.value),
    },
    oddEven: {
      odd: Array.from(qiuseSets.value.red).filter((ball) => ball % 2 !== 0),
      even: Array.from(qiuseSets.value.red).filter((ball) => ball % 2 === 0),
    },
    multiple: {
      bigOdd: Array.from(qiuseSets.value.red).filter(
        (ball) => ball >= bigSmallThreshold.value && ball % 2 !== 0,
      ),
      bigEven: Array.from(qiuseSets.value.red).filter(
        (ball) => ball >= bigSmallThreshold.value && ball % 2 === 0,
      ),
      smallOdd: Array.from(qiuseSets.value.red).filter(
        (ball) => ball < bigSmallThreshold.value && ball % 2 !== 0,
      ),
      smallEven: Array.from(qiuseSets.value.red).filter(
        (ball) => ball < bigSmallThreshold.value && ball % 2 === 0,
      ),
    },
  },

  green: {
    all: Array.from(qiuseSets.value.green),
    bigSmall: {
      big: Array.from(qiuseSets.value.green).filter((ball) => ball >= bigSmallThreshold.value),
      small: Array.from(qiuseSets.value.green).filter((ball) => ball < bigSmallThreshold.value),
    },
    oddEven: {
      odd: Array.from(qiuseSets.value.green).filter((ball) => ball % 2 !== 0),
      even: Array.from(qiuseSets.value.green).filter((ball) => ball % 2 === 0),
    },
    multiple: {
      bigOdd: Array.from(qiuseSets.value.green).filter(
        (ball) => ball >= bigSmallThreshold.value && ball % 2 !== 0,
      ),
      bigEven: Array.from(qiuseSets.value.green).filter(
        (ball) => ball >= bigSmallThreshold.value && ball % 2 === 0,
      ),
      smallOdd: Array.from(qiuseSets.value.green).filter(
        (ball) => ball < bigSmallThreshold.value && ball % 2 !== 0,
      ),
      smallEven: Array.from(qiuseSets.value.green).filter(
        (ball) => ball < bigSmallThreshold.value && ball % 2 === 0,
      ),
    },
  },
}))
</script>
<template>
  <div class="flex min-w-[250px] flex-col font-noto-sans-tc text-txt-base">
    <div class="flex items-center justify-start rounded-t-[20px] bg-bw-800 px-4 py-[8px]">
      <span class="text-[14px] font-[700] leading-[23px] text-white">
        {{ $t('qiuse.betTypeTitle') }}
      </span>
    </div>
    <div class="flex-1 overflow-hidden rounded-b-[20px] bg-bw-100 shadow-md">
      <div class="base max-h-[607px] overflow-y-auto bg-white p-4">
        <div class="space-y-4">
          <div v-for="(color, colorKey) in colorCategories" :key="colorKey">
            <h2 class="mb-2 font-bold" :class="`text-wave-${colorKey}`">
              {{ $t(`qiuse.${colorKey}`) }}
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

          <QiuseTypeList :colorCategories="colorCategories" :betType="'bigSmall'" />
          <QiuseTypeList :colorCategories="colorCategories" :betType="'oddEven'" />
          <QiuseTypeList :colorCategories="colorCategories" :betType="'multiple'" />
        </div>
      </div>
    </div>
  </div>
</template>
