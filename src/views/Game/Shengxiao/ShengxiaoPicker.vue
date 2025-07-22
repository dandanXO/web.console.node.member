<script setup lang="ts">
import { ref } from 'vue'

import type { ZodiacType } from '@/types/enums'
import { useGameStore } from '@/stores'
import { padLeadingZero } from '@/utils/numbers'
import ShengxiaoChipInput from './ShengxiaoChipInput.vue'

const props = defineProps<{
  zodiacSets: Set<number>
  zodiac: ZodiacType
  selected: boolean
  disabled: boolean
}>()

const gameStore = useGameStore()
const betUnits = ref<number>()

const getBallStyles = (number: string): string[] => {
  const styleMap = {
    red: ['border-[#FF7171]', 'bg-wave-red'],
    blue: ['border-[#4A9BF9]', 'bg-wave-blue'],
    green: ['border-[#60B39F]', 'bg-wave-green'],
  }

  const ballColor = gameStore.getBallColorByNumber(number) as keyof typeof styleMap
  return styleMap[ballColor]
}
</script>

<template>
  <div
    class="flex h-[70px] w-[356px] cursor-pointer items-center rounded-[3px] border border-[#ECECEC] bg-white p-2.5 text-txt-card-tit transition-colors duration-200 hover:bg-[#FF999E]"
    :class="{
      'bg-[#FFF] bg-gradient-to-b from-[#FFBDC1] to-[#FFBDC1]': selected,
      'bg-[#A2A2A2]': disabled,
    }"
  >
    <div class="relative flex h-[50px] w-[56px] items-center justify-end pl-2.5 font-noto-serif-tc">
      <div class="h-[36px] w-[36px] rounded-full bg-[#FCEEBD]">
        <span class="absolute right-[8px] top-[-6px] text-[40px] font-bold">{{
          $t(`zodiac.${zodiac}`)
        }}</span>
      </div>
    </div>
    <div class="flex w-[210px] gap-[10px] px-[10px]">
      <div
        v-for="number in zodiacSets"
        :key="number"
        :class="getBallStyles(number.toString())"
        class="flex h-[30px] w-[30px] items-center justify-center rounded-full border font-montserrat text-[20px] font-bold text-white"
      >
        {{ padLeadingZero(number, 2) }}
      </div>
    </div>
    <div class="flex w-[70px] flex-col gap-[5px] pl-[10px]">
      <div class="pr-[5px] text-right font-montserrat text-[16px] font-bold text-wave-blue">
        11.8
      </div>

      <ShengxiaoChipInput v-model:value="betUnits" :disabled="disabled" :playType="zodiac" />
    </div>
  </div>
</template>
