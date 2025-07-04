<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { getSumByNumbers, isBigNumbers, isOddNumbers } from '@/utils/game'

import { padLeadingZero } from '@/utils/numbers'

const { t } = useI18n()

const props = defineProps<{
  spanInfo: {
    result: {
      general: string[]
      special: string[]
      TAIHAO: string[]
      TEWEI3?: string
    }
  }
}>()

const isBig = computed(() =>
  isBigNumbers(getSumByNumbers(props.spanInfo.result.general.map(Number))),
)
const isOdd = computed(() =>
  isOddNumbers(getSumByNumbers(props.spanInfo.result.general.map(Number))),
)

const isTaihaoEmpty = computed(() => {
  return props.spanInfo.result.TAIHAO.every((item) => item === '')
})

const sum = computed(() => {
  return getSumByNumbers(props.spanInfo.result.general.map(Number))
})
</script>

<template>
  <div class="flex w-full items-center justify-center font-[noto-sans-tc] text-[12px] font-medium">
    <div class="mx-auto flex">
      <div class="flex px-2 text-[#707070]">
        <span class="mr-1 font-bold text-bw-200">
          {{ t('gameResults.sum') }}
        </span>

        <template v-if="sum">
          <span class="mr-1 text-white">
            {{ sum }}
          </span>
          /
          <div class="ml-1 mr-1 text-[#83B4FF]">
            {{ t(`gameResults.${isBig ? 'L' : 'S'}`) }}
          </div>
          /
          <div class="ml-1 text-txt-attention-normal">
            {{ t(`gameResults.${isOdd ? 'O' : 'E'}`) }}
          </div>
        </template>
        <span v-else class="text-bw-200">?</span>
      </div>
      <div class="mr-[10px] h-[18px] w-[1px] bg-[#E8E8E8] opacity-30"></div>
      <div class="flex">
        <span class="mr-1 text-nowrap font-bold text-bw-200">
          {{ t('gameResults.taihao') }}
        </span>
        <span class="text-txt-attention-normal" v-if="!isTaihaoEmpty">
          {{ props.spanInfo.result.TAIHAO.map((item) => padLeadingZero(item, 2)).join(',') }}
        </span>
        <span v-else class="text-bw-200">?</span>
      </div>
      <div class="ml-[10px] mr-[10px] h-[18px] w-[1px] bg-[#E8E8E8] opacity-30"></div>

      <div class="flex">
        <span class="mr-1 text-nowrap font-bold text-bw-200">{{ t('gameResults.tesan') }}</span>
        <span class="text-txt-attention-normal" v-if="props.spanInfo.result.TEWEI3">
          {{ padLeadingZero(props.spanInfo.result.TEWEI3, 2) }}
        </span>
        <span v-else class="text-bw-200">?</span>
      </div>
    </div>
  </div>
</template>
