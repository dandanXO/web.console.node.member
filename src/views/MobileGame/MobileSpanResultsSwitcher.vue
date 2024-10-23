<script setup lang="ts">
import { ref, computed } from 'vue'

import type { Props } from '@/views/GameResults/GameResult.vue'
import MobileGameBalls from '@/views/MobileGame/MobileGameDetail/MobileGameBalls.vue'
import MobileOtherInfo from '@/views/MobileGame/MobileGameDetail/MobileOtherInfo.vue'

interface SpanInfo {
  span: string
  result: Props['spanInfo']['result']
}

const dataSource: SpanInfo[] = [
  {
    span: 'A24043',
    result: {
      general: [28, 21, 1, 7, 3, 30],
      special: [45],
      taihao: [1, 2, 4, 6],
      tesan: [718],
      isBig: true,
      isOdd: true,
    },
  },
  {
    span: 'A24044',

    result: {
      general: [12, 17, 23, 34, 45, 48],
      special: [20],
      taihao: [1, 2, 4, 6],
      tesan: [718],
      isBig: true,
      isOdd: true,
    },
  },
  {
    span: 'A24045',

    result: {
      general: [5, 6, 7, 18, 29, 35],
      special: [6],
      taihao: [1, 2, 4, 6],
      tesan: [718],
      isBig: true,
      isOdd: true,
    },
  },
  {
    span: 'A24046',

    result: {
      general: [5, 6, 7, 18, 29, 35],
      special: [6],
      taihao: [1, 2, 4, 6],
      tesan: [718],
      isBig: true,
      isOdd: true,
    },
  },
]

const currentIndex = ref(dataSource.length - 1)
const isDetailOpen = ref(false)

const handleClickLeft = () => {
  currentIndex.value -= 1
}

const handleClickRight = () => {
  currentIndex.value += 1
}

const currentResult = computed(() => dataSource[currentIndex.value])
</script>

<template>
  <div class="flex w-full flex-col items-center justify-center font-[noto-sans-tc]">
    <div
      v-if="isDetailOpen"
      class="flex h-[35px] w-full items-center justify-between bg-gradient-to-b from-[#282828] to-[#191919] px-[10px]"
    >
      <img
        v-if="currentIndex > 0"
        @click="handleClickLeft"
        src="@/assets/images/mobile/arrow-left-active-icon.svg"
      />
      <img v-else src="@/assets/images/mobile/arrow-left-icon.svg" />
      <div class="text-sm font-bold">
        <span class="mr-1 text-[#FDFFAB]">{{ currentResult.span }}</span>
        <span class="text-white">{{ $t('gameResults.span') }}</span>
      </div>
      <img
        v-if="currentIndex < dataSource.length - 1"
        @click="handleClickRight"
        src="@/assets/images/mobile/arrow-right-active-icon.svg"
      />
      <img v-else src="@/assets/images/mobile/arrow-right-icon.svg" />
    </div>
    <div
      class="relative flex w-full items-center justify-center bg-[#282828] duration-500 ease-in-out"
      :class="isDetailOpen ? 'min-h-[102px] pb-[5px] pt-[10px]' : 'min-h-[35px]'"
    >
      <div class="flex w-full flex-col items-center justify-center">
        <MobileGameBalls :result="currentResult.result" :is-detail-open="isDetailOpen" />

        <div
          class="absolute right-[10px] flex h-[14px] w-[14px] items-center justify-center rounded-full bg-[#6e6e6e] transition-all duration-500 ease-in-out"
          :style="{ bottom: isDetailOpen ? '7px' : 'auto', top: isDetailOpen ? 'auto' : '25%' }"
          @click="isDetailOpen = !isDetailOpen"
        >
          <img
            src="@/assets/images/mobile/arrow-close.svg"
            :class="{ 'rotate-180': isDetailOpen }"
            class="transition-transform duration-500 ease-in-out"
          />
        </div>
        <transition
          name="fade-slide"
          enter-active-class="transition-all duration-500 ease-in-out"
          leave-active-class="transition-all duration-500 ease-in-out"
        >
          <div v-if="isDetailOpen" class="mt-[10px] flex w-full items-center justify-center">
            <MobileOtherInfo :span-info="currentResult" class="w-full" />
          </div>
        </transition>
      </div>
    </div>
  </div>
</template>
