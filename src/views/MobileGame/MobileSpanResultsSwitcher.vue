<script setup lang="ts">
import { ref, computed, watch, onMounted, toRef } from 'vue'

import MobileGameBalls from '@/views/MobileGame/MobileGameDetail/MobileGameBalls.vue'
import MobileOtherInfo from '@/views/MobileGame/MobileGameDetail/MobileOtherInfo.vue'
import { useGameStore, useSpanStore } from '@/stores'
import { useGameResults } from '@/composables/useGameResults'

const spanStore = useSpanStore()
const gameStore = useGameStore()

const isDetailOpen = ref(false)
const gameFilterIdRef = toRef(() => gameStore.currentGameId)
const { formattedGameResults, getEvenSmallClass } = useGameResults(gameFilterIdRef)

const currentResultIndex = ref(0)

const gameResultsInAscOrder = computed(() => {
  return [...formattedGameResults.value].reverse()
})

const currentResult = computed(() => {
  if (!gameResultsInAscOrder.value.length) return null

  // for display UI
  // return {
  //   ...gameResultsInAscOrder.value[currentResultIndex.value],
  //   result: {
  //     ...gameResultsInAscOrder.value[currentResultIndex.value].result,
  //     special: ['08'],
  //     general: ['03', '02', '35', '24', '48', '25'],
  //     TAIHAO: ['01', '02', '03', '04'],
  //     TEWEI3: '718',
  //   },
  // }
  return gameResultsInAscOrder.value[currentResultIndex.value]
})

const handleClickLeft = () => {
  currentResultIndex.value -= 1
}

const handleClickRight = () => {
  currentResultIndex.value += 1
}

const fetchGameResults = () => {
  const gameId = gameStore.currentGameId
  if (!gameId) return

  spanStore.getGameResultsFromWs({ gameId })
}

watch(
  () => gameStore.currentGameId,
  () => {
    fetchGameResults()
  },
  {
    immediate: true,
  },
)

onMounted(() => {
  spanStore.bindEvents()
})
</script>

<template>
  <div class="flex w-full flex-col items-center justify-center font-[noto-sans-tc]">
    <div
      v-show="isDetailOpen"
      class="flex h-[35px] w-full items-center justify-between bg-gradient-to-b from-[#282828] to-[#191919] px-[10px]"
    >
      <img
        v-if="currentResultIndex > 0"
        @click="handleClickLeft"
        src="@/assets/images/mobile/arrow-left-active-icon.svg"
      />
      <img v-else src="@/assets/images/mobile/arrow-left-icon.svg" />
      <div class="font-arial text-sm">
        <span class="mr-1 font-bold text-[#FDFFAB]">{{ currentResult?.code }}</span>
        <span class="font-bold text-white">{{ $t('gameResults.span') }}</span>
      </div>
      <img
        v-if="currentResultIndex < gameResultsInAscOrder.length - 1"
        @click="handleClickRight"
        src="@/assets/images/mobile/arrow-right-active-icon.svg"
      />
      <img v-else src="@/assets/images/mobile/arrow-right-icon.svg" />
    </div>
    <div
      class="relative flex w-full items-center justify-center bg-[#282828] transition-all duration-500 ease-in-out"
      :class="isDetailOpen ? 'min-h-[102px] pb-[5px] pt-[10px]' : 'min-h-[35px]'"
      @click="isDetailOpen = !isDetailOpen"
    >
      <div class="flex w-full flex-col items-center justify-center gap-3" v-if="currentResult">
        <MobileGameBalls :result="currentResult?.result" :is-detail-open="isDetailOpen" />

        <div
          class="absolute right-[10px] flex h-[14px] w-[14px] items-center justify-center rounded-full bg-[#6e6e6e]"
          :class="isDetailOpen ? 'bottom-[15px]' : 'top-1/4'"
        >
          <img
            src="@/assets/images/mobile/arrow-close.svg"
            :class="{ 'rotate-180': isDetailOpen }"
          />
        </div>
        <div v-show="isDetailOpen" class="mt-[10px] flex w-full items-center justify-center">
          <MobileOtherInfo :span-info="currentResult" class="w-full" />
        </div>
      </div>
    </div>
  </div>
</template>
