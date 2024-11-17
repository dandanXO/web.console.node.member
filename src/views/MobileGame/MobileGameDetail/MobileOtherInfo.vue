<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { getSumByNumbers, isBigNumbers, isOddNumbers } from '@/utils/game'

import { padLeadingZero } from '@/utils/numbers'

const { t } = useI18n()

const props = defineProps<{
  spanInfo: {
    result: {
      general: number[]
      special: number[]
      taihao: number[]
      tesan: number[]
    }
  }
}>()

const isBig = computed(() => isBigNumbers(getSumByNumbers(props.spanInfo.result.general)))
const isOdd = computed(() => isOddNumbers(getSumByNumbers(props.spanInfo.result.general)))
</script>

<template>
  <div class="flex w-full items-center justify-center font-[noto-sans-tc] text-[12px] font-medium">
    <div class="flex w-full max-w-[315px]">
      <div class="flex px-2 text-[#707070]">
        <div class="mr-1">
          <span class="mr-1 font-bold text-bw-200">
            {{ t('gameResults.sum') }}
          </span>
          <span class="text-white">
            {{ getSumByNumbers(props.spanInfo.result.general) }}
          </span>
        </div>
        /
        <div class="ml-1 mr-1 text-[#83B4FF]">
          {{ t(`gameResults.${isBig ? 'big' : 'small'}`) }}
        </div>
        /
        <div class="ml-1 text-txt-attention-normal">
          {{ t(`gameResults.${isOdd ? 'odd' : 'even'}`) }}
        </div>
      </div>
      <div class="mr-[10px] h-[18px] w-[1px] bg-[#E8E8E8] opacity-30"></div>
      <div class="flex">
        <div class="mr-1">
          <span class="mr-1 font-bold text-bw-200">
            {{ t('gameResults.taihao') }}
          </span>
          <span class="text-txt-attention-normal">{{
            props.spanInfo.result.taihao.map((item) => padLeadingZero(item, 2)).join(',')
          }}</span>
        </div>
      </div>
      <div class="ml-[10px] mr-[10px] h-[18px] w-[1px] bg-[#E8E8E8] opacity-30"></div>

      <div class="flex">
        <div class="mr-1">
          <span class="mr-1 font-bold text-bw-200">{{ t('gameResults.tesan') }}</span>
          <span class="text-txt-attention-normal">{{
            props.spanInfo.result.tesan.map((item) => padLeadingZero(item, 2)).join(',')
          }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
