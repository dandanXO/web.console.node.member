<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import { useGameStore } from '@/stores'
import { getBallColorByNumber, getZodiacByNumber, getSumByNumbers } from '@/utils/game'
import { padLeadingZero } from '@/utils/numbers'

export interface Props {
  spanInfo: {
    span: string
    result: {
      general: number[]
      special: number[]
      taihao: number[]
      tesan: number[]
      isBig: boolean
      isOdd: boolean
    }
  }
}
const props = defineProps<Props>()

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
        <div class="flex min-w-[130px] justify-center px-2">
          <div class="mr-1 font-normal text-txt-base">
            {{ t('gameResults.sum') }} {{ getSumByNumbers(props.spanInfo.result.general) }}
          </div>
          /
          <div class="ml-1 mr-1 font-normal text-[#166EC0]">
            {{ t(`gameResults.${spanInfo.result.isBig ? 'big' : 'small'}`) }}
          </div>
          /
          <div class="ml-1 font-normal text-txt-attention">
            {{ t(`gameResults.${spanInfo.result.isOdd ? 'odd' : 'even'}`) }}
          </div>
        </div>
        <div
          class="divider divider-horizontal mx-[5px] w-[5px] before:w-[1px] before:bg-bw-200 after:w-[1px] after:bg-bw-200"
        />
        <div class="flex min-w-[130px] justify-center px-2">
          <div class="mr-1 font-normal text-txt-base">
            {{ t('gameResults.taihao') }}
            <span class="font-normal text-txt-attention">{{
              props.spanInfo.result.taihao.map((item) => padLeadingZero(item, 2)).join(',')
            }}</span>
          </div>
        </div>
        <div
          class="divider divider-horizontal mx-[5px] w-[5px] before:w-[1px] before:bg-bw-200 after:w-[1px] after:bg-bw-200"
        />
        <div class="flex min-w-[130px] justify-center">
          <div class="mr-1 font-normal text-txt-base">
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
