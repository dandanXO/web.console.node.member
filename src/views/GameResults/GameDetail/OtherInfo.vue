<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '@/stores'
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
  <!-- translations of games are different from the figma, so create a new translation sets for the game names -->
  <div class="flex items-center font-[noto-sans-tc] text-[12px] font-medium">
    <div class="flex min-w-[105px] border-r border-bw-300 px-2">
      <div class="mr-1 text-txt-base">
        {{ t('gameResults.sum') }} {{ getSumByNumbers(props.spanInfo.result.general) }}
      </div>
      /
      <div class="ml-1 mr-1 text-[#166EC0]">{{ t(`gameResults.${isBig ? 'big' : 'small'}`) }}</div>
      /
      <div class="ml-1 text-txt-attention">{{ t(`gameResults.${isOdd ? 'odd' : 'even'}`) }}</div>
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
</template>
