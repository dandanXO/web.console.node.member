<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import { useAppStore, useGameStore } from '@/stores'
import { padLeadingZero } from '@/utils/numbers'
interface Props {
  isDetailOpen: boolean
  result: {
    general: string[]
    special: string[] // 特碼只有一個號碼, 後端為了彈性所以用陣列包起來
  }
}

const { t } = useI18n()
const appStore = useAppStore()
const gameStore = useGameStore()
defineProps<Props>()

const getBallClasses = (ball: string | undefined, isDetailOpen: boolean) => {
  const baseClasses = [
    'flex items-center justify-center rounded-full border font-[arial] font-bold text-white',
    ball ? `bg-wave-${gameStore.getBallColorByNumber(ball)}` : 'bg-bw-600',
    !isDetailOpen ? 'h-[18px] w-[19px] text-[12px]' : ' h-[33px] w-[35px] text-[20px]',
  ]

  const borderClasses = {
    'border-[#60b39f]': ball && gameStore.getBallColorByNumber(ball) === 'green',
    'border-[#ff7171]': ball && gameStore.getBallColorByNumber(ball) === 'red',
    'border-[#4a9bf9]': ball && gameStore.getBallColorByNumber(ball) === 'blue',
    'border-transparent': !ball,
  }

  return [...baseClasses, borderClasses]
}
</script>

<template>
  <div class="flex font-[noto-sans-tc]">
    <div class="flex">
      <div
        v-for="ball in result.general"
        :key="ball"
        class="flex flex-col items-center"
        :class="isDetailOpen ? 'mr-[10px] justify-start' : 'mr-[15px] justify-center'"
      >
        <div :class="getBallClasses(ball, isDetailOpen)">
          <span v-if="ball">
            {{ padLeadingZero(ball, 2) }}
          </span>
          <span v-else>?</span>
        </div>
        <div v-if="isDetailOpen && ball" class="zodiac mt-[7px] text-[12px] text-white">
          {{ t(`zodiac.${appStore.getZodiacByNumber(ball)}`) }}
        </div>
      </div>
    </div>

    <div
      class="flex flex-col items-center border-l-[1px] border-l-[#E8E8E84D] pl-[10px]"
      :class="isDetailOpen ? 'mr-[10px] justify-start' : 'mr-[15px] justify-center'"
    >
      <div v-for="ball in result.special" :key="ball" class="flex flex-col items-center">
        <div :class="getBallClasses(ball, isDetailOpen)">
          <span v-if="ball">
            {{ padLeadingZero(ball, 2) }}
          </span>
          <span v-else>?</span>
        </div>
        <div
          v-if="isDetailOpen && ball"
          class="zodiac mt-[7px] text-[12px] text-txt-attention-normal"
        >
          {{ t(`zodiac.${appStore.getZodiacByNumber(ball)}`) }}
        </div>
      </div>
    </div>
  </div>
</template>
