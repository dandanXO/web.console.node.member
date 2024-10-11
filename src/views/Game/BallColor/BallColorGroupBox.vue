<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { BallColorType, BallColorBetType } from '@/types'
import BallColorInput from './BallColorInput.vue'

const props = defineProps({
  ballColor: {
    type: String as () => BallColorType,
    required: true,
  },
  ballIndex: {
    type: Number,
    required: true,
  },
})

const { t } = useI18n()

const boxClass = computed(() => `border-wave-${props.ballColor} bg-wave-light-${props.ballColor}`)

const textColorClass = computed(() => `text-wave-${props.ballColor}`)

const ballColorText = computed(() => t(`ballColor.${props.ballColor}`))

const groups: Array<
  Array<{ label: string; placeholder: string; odds: string; betType: BallColorBetType }>
> = [
  [{ label: '', placeholder: '0', odds: '5.2', betType: BallColorBetType.single }],
  [
    { label: t('ballColor.big'), placeholder: '0', odds: '5.2', betType: BallColorBetType.big },
    { label: t('ballColor.small'), placeholder: '0', odds: '6.7', betType: BallColorBetType.small },
  ],
  [
    { label: t('ballColor.odd'), placeholder: '0', odds: '5.9', betType: BallColorBetType.odd },
    { label: t('ballColor.even'), placeholder: '0', odds: '5.9', betType: BallColorBetType.even },
  ],
  [
    {
      label: t('ballColor.bigOdd'),
      placeholder: '0',
      odds: '9.5',
      betType: BallColorBetType.bigOdd,
    },
    {
      label: t('ballColor.bigEven'),
      placeholder: '0',
      odds: '11.8',
      betType: BallColorBetType.bigEven,
    },
    {
      label: t('ballColor.smallOdd'),
      placeholder: '0',
      odds: '15.8',
      betType: BallColorBetType.smallOdd,
    },
    {
      label: t('ballColor.smallEven'),
      placeholder: '0',
      odds: '11.8',
      betType: BallColorBetType.smallEven,
    },
  ],
]
</script>

<template>
  <div
    class="flex w-[355px] flex-col rounded-lg border bg-base-100 px-2.5 py-2.5"
    :class="boxClass"
  >
    <template v-for="(group, groupIndex) in groups">
      <div
        v-for="(betItem, betIndex) in group"
        :key="`${betItem.label}-${betIndex}`"
        class="flex items-center justify-between px-2.5 py-2.5"
      >
        <span class="min-w-[56px]" :class="textColorClass">
          {{ ballColorText }}{{ betItem.label }}
        </span>
        <div class="flex items-center font-[500] text-[#666666]">
          <BallColorInput :betItem="betItem" :ballColor="ballColor" :ballIndex="ballIndex" />
        </div>
        <div class="w-[45px] text-right font-bold text-txt-card-base">{{ betItem.odds }}</div>
      </div>
      <hr v-if="groupIndex !== groups.length - 1" :key="groupIndex" class="my-2 border-gray-300" />
    </template>
  </div>
</template>

<style scopedlang="scss">
input {
  -webkit-box-sizing: border-box; /* Safari/Chrome, other WebKit */
  -moz-box-sizing: border-box; /* Firefox, other Gecko */
  box-sizing: border-box; /* Opera/IE 8+ */
}

/** 隱藏 input tag type=number 瀏覽器預設 style */
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

/** 隱藏 input tag type=number 瀏覽器預設 style */
input[type='number'] {
  -moz-appearance: textfield; /* For Firefox */
}
</style>
