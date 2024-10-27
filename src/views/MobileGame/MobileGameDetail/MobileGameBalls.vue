<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { getBallColorByNumber, getZodiacByNumber } from '@/utils/game'
import { padLeadingZero } from '@/utils/numbers'
interface Props {
  isDetailOpen: boolean
  result: {
    general: number[]
    special: number[] // 特碼只有一個號碼, 後端為了彈性所以用陣列包起來
  }
}

const { t } = useI18n()

defineProps<Props>()
</script>

<template>
  <div
    class="flex font-[noto-sans-tc]"
    :class="isDetailOpen ? 'min-h-[74px] items-start' : 'min-h-[35px] items-center'"
  >
    <div class="flex">
      <div
        v-for="ball in result.general"
        :key="ball"
        class="flex flex-col items-center"
        :class="isDetailOpen ? 'mr-[10px] justify-start' : 'mr-[15px] justify-center'"
      >
        <div
          :class="[
            'flex items-center justify-center rounded-full border font-[arial] font-bold text-white',
            `bg-wave-${getBallColorByNumber(ball)}`,
            !isDetailOpen ? 'h-[18px] w-[19px] text-[12px]' : ' h-[33px] w-[35px] text-[20px]',
            {
              'border-[#60b39f]': getBallColorByNumber(ball) === 'green',
              'border-[#ff7171]': getBallColorByNumber(ball) === 'red',
              'border-[#4a9bf9]': getBallColorByNumber(ball) === 'blue',
            },
          ]"
        >
          {{ padLeadingZero(ball, 2) }}
        </div>
        <div v-if="isDetailOpen" class="zodiac mt-[7px] text-[12px] text-white">
          {{ t(`zodiac.${getZodiacByNumber(ball)}`) }}
        </div>
      </div>
    </div>
    <div
      class="mr-[10px] mt-[2px] w-[1px] bg-[#E8E8E8] opacity-30"
      :class="isDetailOpen ? 'h-[54px]' : 'mt-[1px] h-[18px]'"
    ></div>
    <div
      class="flex flex-col items-center"
      :class="isDetailOpen ? 'mr-[10px] justify-start' : 'mr-[15px] justify-center'"
    >
      <div v-for="ball in result.special" :key="ball" class="flex flex-col items-center">
        <div
          :class="[
            'flex items-center justify-center rounded-full border font-[arial] font-bold text-white',
            `bg-wave-${getBallColorByNumber(ball)}`,
            !isDetailOpen ? 'h-[18px] w-[19px] text-[12px]' : ' h-[33px] w-[35px] text-[20px]',
            {
              'border-[#60b39f]': getBallColorByNumber(ball) === 'green',
              'border-[#ff7171]': getBallColorByNumber(ball) === 'red',
              'border-[#4a9bf9]': getBallColorByNumber(ball) === 'blue',
            },
          ]"
        >
          {{ padLeadingZero(ball, 2) }}
        </div>
        <div v-if="isDetailOpen" class="zodiac mt-[7px] text-[12px] text-txt-attention-normal">
          {{ t(`zodiac.${getZodiacByNumber(ball)}`) }}
        </div>
      </div>
    </div>
  </div>
</template>
