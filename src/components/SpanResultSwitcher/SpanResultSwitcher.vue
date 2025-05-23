<script setup lang="ts">
import { computed, ref, onMounted, watch, toRef } from 'vue'

import { useAppStore, useGameStore, useSpanStore } from '@/stores'
import { padLeadingZero } from '@/utils/numbers'
import { useGameResults } from '@/composables/useGameResults'
import { getBallColorByNumber, getSumByNumbers, isBigNumbers, isOddNumbers } from '@/utils/game'

const appStore = useAppStore()
const gameStore = useGameStore()
const spanStore = useSpanStore()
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

const taihaoDisplay = computed(() => {
  if (!currentResult.value) return '-'
  const taihao = currentResult.value.result.TAIHAO
  return taihao.filter((item) => item === '').length === 0 ? taihao.join(',') : '?'
})

const tesanDisplay = computed(() => {
  return currentResult.value?.result?.TEWEI3 || '?'
})

const sumBigSmall = computed(() => {
  if (!sum.value) return '-'
  return isBigNumbers(sum.value) ? 'L' : 'S'
})

const sumOddEven = computed(() => {
  if (!sum.value) return '-'
  return isOddNumbers(sum.value) ? 'O' : 'E'
})

const getBallStyles = (number: number): string[] => {
  const styleMap = {
    red: ['border-[#FF7171]', 'bg-wave-red'],
    blue: ['border-[#4A9BF9]', 'bg-wave-blue'],
    green: ['border-[#60B39F]', 'bg-wave-green'],
  }

  const ballColor = getBallColorByNumber(number) as keyof typeof styleMap
  return styleMap[ballColor]
}

const parseNumbers = (items: string[]): number[] => {
  return items.map((item) => parseInt(item)).filter((item) => !isNaN(item))
}

const sum = computed(() => {
  if (!currentResult.value) return null

  const generalNumbers = currentResult.value.result.general
  const specialNumbers = currentResult.value.result.special

  if (
    generalNumbers.some((item) => isNaN(parseInt(item))) ||
    specialNumbers.some((item) => isNaN(parseInt(item)))
  ) {
    return null
  }

  const allNumbers = [...parseNumbers(generalNumbers), ...parseNumbers(specialNumbers)]
  return getSumByNumbers(allNumbers)
})

const handleClickPrevResult = () => {
  currentResultIndex.value = currentResultIndex.value - 1
}

const handleClickNextResult = () => {
  currentResultIndex.value = currentResultIndex.value + 1
}

const fetchGameResults = () => {
  const gameId = gameStore.currentGameId
  if (!gameId) return

  spanStore.getGameResultsFromWs({ gameId })
}

watch(
  () => gameStore.currentGameId,
  () => fetchGameResults(),
  {
    immediate: true,
  },
)

onMounted(() => {
  fetchGameResults()
})
</script>

<template>
  <div
    v-if="gameResultsInAscOrder.length"
    class="min-w-[370px] rounded-[8px] border-[1px] border-[#494949] bg-[#282828] font-[arial] text-white"
  >
    <div
      class="flex h-6 items-center justify-between bg-gradient-to-b from-[#282828] to-[#191919] px-[7px] py-1 text-[12px] font-semibold"
    >
      <img
        v-show="currentResultIndex > 0"
        @click="handleClickPrevResult"
        src="@/assets/images/mobile/arrow-left-active-icon.svg"
        class="cursor-pointer"
      />
      <img
        v-show="currentResultIndex === 0"
        src="@/assets/images/mobile/arrow-left-icon.svg"
        class="cursor-not-allowed"
      />

      <div class="flex flex-row font-[700]">
        {{ $t(`games.${gameStore.currentGameId}`)?.substring(0, 2) }}
        <div class="mx-0.5 font-[700] text-[#FDFFAB]">
          {{ currentResult?.code }}
        </div>
        {{ $t('playNav.span') }}
      </div>

      <img
        v-show="currentResultIndex < gameResultsInAscOrder.length - 1"
        @click="handleClickNextResult"
        src="@/assets/images/mobile/arrow-right-active-icon.svg"
        class="cursor-pointer"
      />
      <img
        v-show="currentResultIndex === gameResultsInAscOrder.length - 1"
        src="@/assets/images/mobile/arrow-right-icon.svg"
        class="cursor-not-allowed"
      />
    </div>
    <div class="flex items-center gap-[10px] px-[17px] py-3 font-arial-black">
      <div v-for="number in currentResult?.result?.general" :key="number" class="flex items-center">
        <template v-if="number">
          <div
            :class="[
              'flex h-[24px] w-[24px] items-center justify-center rounded-full border text-[16px] font-[900]',
              getBallStyles(parseInt(number)),
            ]"
          >
            {{ padLeadingZero(number, 2) }}
          </div>
          <div class="ml-[3px] text-[11px]">
            {{ $t(`zodiac.${appStore.getZodiacByNumber(parseInt(number))}`) }}
          </div>
        </template>
        <template v-else>
          <div
            class="mr-[14px] flex h-[24px] w-[24px] items-center justify-center rounded-full bg-bw-600"
          >
            <img
              class="h-[18px] w-[18px]"
              src="@/assets/images/question-mark-icon.svg"
              alt="question-mark"
            />
          </div>
        </template>
      </div>
      <div class="h-6 self-stretch border-l border-[#E8E8E8] opacity-30"></div>
      <div v-for="number in currentResult?.result?.special" :key="number" class="flex items-center">
        <template v-if="number">
          <div
            :class="[
              'flex h-[24px] w-[24px] items-center justify-center rounded-full border text-[16px] font-[900]',
              getBallStyles(parseInt(number)),
            ]"
          >
            {{ padLeadingZero(number, 2) }}
          </div>
          <div class="ml-[3px] text-[11px] text-[#FF999E]">
            {{ $t(`zodiac.${appStore.getZodiacByNumber(parseInt(number))}`) }}
          </div>
        </template>
        <template v-else>
          <div class="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-bw-600">
            <img
              class="h-[18px] w-[18px]"
              src="@/assets/images/question-mark-icon.svg"
              alt="question-mark"
            />
          </div>
        </template>
      </div>
    </div>
    <div class="mb-1 text-center font-noto-sans-tc text-[12px]">
      <span class="inline-flex gap-1">
        <b>{{ $t('gameResults.sum') }} &nbsp;</b>
        <template v-if="sum">
          <span> {{ sum }}</span>
          <span class="text-[#707070]">/</span>
          <span :class="getEvenSmallClass(sumBigSmall)">{{
            sumBigSmall === 'L' ? $t('gameResults.L') : $t('gameResults.S')
          }}</span>
          <span class="text-[#707070]">/</span>
          <span :class="getEvenSmallClass(sumOddEven)">{{
            sumOddEven === 'O' ? $t('gameResults.O') : $t('gameResults.E')
          }}</span>
        </template>
        <template v-else>
          <span>?</span>
        </template>
      </span>

      <span class="mx-3 h-[18px] self-stretch border-l border-[#E8E8E8] opacity-30"></span>

      <span>
        <b>{{ $t('gameResults.taihao') }} &nbsp;</b>
        <span :class="taihaoDisplay === '?' ? 'text-white' : 'text-[#FF999E]'">{{
          taihaoDisplay
        }}</span>
      </span>

      <span class="mx-3 h-[18px] self-stretch border-l border-[#E8E8E8] opacity-30"></span>

      <span>
        <b>{{ $t('gameResults.tesan') }} &nbsp;</b>
        <span :class="tesanDisplay === '?' ? 'text-white' : 'text-[#FF999E]'">{{
          tesanDisplay
        }}</span>
      </span>
    </div>
  </div>
</template>
