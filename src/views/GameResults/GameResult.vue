<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { useGameStore } from '@/stores'
import {
  getBallColorByNumber,
  getZodiacByNumber,
  getSumByNumbers,
  isBigNumbers,
  isOddNumbers,
} from '@/utils/game'

import { padLeadingZero } from '@/utils/numbers'

export interface GameResultProps {
  span: string
  result: {
    general: number[]
    special: number[]
    taihao: number[]
    tesan: number[]
  }
}
const props = defineProps<{ spanInfo: GameResultProps }>()

const isBig = computed(() => isBigNumbers(getSumByNumbers(props.spanInfo.result.general)))
const isOdd = computed(() => isOddNumbers(getSumByNumbers(props.spanInfo.result.general)))

const { t } = useI18n()
const gameStore = useGameStore()
</script>

<template>
  <tr class="border-b border-bw-100 hover:bg-txt-attention-lightest">
    <td class="py-4">
      <div class="flex">
        <div class="font-[arial] font-bold text-txt-card-tit">
          {{ t(`games.${gameStore.currentGameId}`) }}
        </div>
        <div class="px-1 font-[arial] font-bold text-main-900">{{ spanInfo.span }}</div>
        {{ t('gameResults.span') }}
      </div>
    </td>
    <td class="py-4">
      <div class="flex justify-center">
        <div class="ball-general">
          <div
            v-for="ball in spanInfo.result.general"
            :key="ball"
            class="mr-2.5 flex flex-col items-center"
          >
            <div
              :class="[
                'ball font-[arial] text-[20px] font-bold text-white',
                `bg-wave-${getBallColorByNumber(ball)}`,
              ]"
            >
              {{ padLeadingZero(ball, 2) }}
            </div>
            <div class="zodiac mt-1 text-[12px] text-txt-base">
              {{ t(`zodiac.${getZodiacByNumber(ball)}`) }}
            </div>
          </div>
        </div>
        <div class="ball-special">
          <div
            v-for="ball in spanInfo.result.special"
            :key="ball"
            class="mr-2.5 flex flex-col items-center"
          >
            <div
              :class="[
                'ball font-[arial] text-[20px] font-bold text-white',
                `bg-wave-${getBallColorByNumber(ball)}`,
              ]"
            >
              {{ padLeadingZero(ball, 2) }}
            </div>
            <div class="zodiac mt-1 text-[12px] text-txt-base">
              {{ t(`zodiac.${getZodiacByNumber(ball)}`) }}
            </div>
          </div>
        </div>
      </div>
    </td>
    <td class="py-4">
      <div class="flex items-center font-[noto-sans-tc] text-[12px] font-medium">
        <div class="flex min-w-[105px] border-r border-bw-300 px-2">
          <div class="mr-1 text-txt-base">
            {{ t('gameResults.sum') }} {{ getSumByNumbers(props.spanInfo.result.general) }}
          </div>
          /
          <div class="ml-1 mr-1 text-[#166EC0]">
            {{ t(`gameResults.${isBig ? 'big' : 'small'}`) }}
          </div>
          /
          <div class="ml-1 text-txt-attention">
            {{ t(`gameResults.${isOdd ? 'odd' : 'even'}`) }}
          </div>
        </div>
        <div class="mr-2 flex min-w-[105px] border-r border-bw-300 px-2">
          <div class="mr-1 text-txt-base">
            {{ t('gameResults.taihao') }}
            <span class="text-txt-attention">{{
              props.spanInfo.result.taihao.map((item) => padLeadingZero(item, 2)).join(',')
            }}</span>
          </div>
        </div>
        <div class="flex min-w-[105px]">
          <div class="mr-1 text-txt-base">
            {{ t('gameResults.tesan') }} {{ props.spanInfo.result.tesan }}
          </div>
        </div>
      </div>
    </td>
  </tr>
</template>

<style lang="scss" scoped>
.ball {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 35px;
  border-radius: 50%;
  box-shadow: 0 0 4px 0 rgba(0, 0, 0, 0.25);
}

.ball-general {
  display: flex;
  border-right: 1px solid theme('colors.bw-200');
  margin-right: 10px;
}
</style>
