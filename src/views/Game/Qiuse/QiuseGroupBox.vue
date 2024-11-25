<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'

import { QiuseColors, QiuseTypes, QiusePickType } from '@/types'
import { useGameStore } from '@/stores'
import { useQiuseStepPlayData } from '@/composables'
import QiuseInput from './QiuseInput.vue'

const gameStore = useGameStore()
const { getQiuseOdds } = useQiuseStepPlayData()
const { isOddsGame } = storeToRefs(gameStore)

interface Props {
  color: QiuseColors
  tabIndex: number
  pickType: QiusePickType
}

const props = defineProps<Props>()

const { t } = useI18n()

const boxClass = computed(() => `border-wave-${props.color} bg-wave-light-${props.color}`)

const textColorClass = computed(() => `text-wave-${props.color}`)

const ballColorText = computed(() => t(`qiuse.${props.color}`))

const getOddsForBetType = (betType: QiuseTypes) =>
  getQiuseOdds({
    betType,
    isOddsGame: isOddsGame.value,
    color: props.color,
    tabIndex: props.tabIndex,
    pickType: props.pickType,
  })

const groups = computed(() => [
  [
    {
      label: '',
      placeholder: '0',
      odds: getOddsForBetType(QiuseTypes.single),
      betType: QiuseTypes.single,
    },
  ],
  [
    {
      label: t('qiuse.big'),
      placeholder: '0',
      odds: getOddsForBetType(QiuseTypes.big),
      betType: QiuseTypes.big,
    },
    {
      label: t('qiuse.small'),
      placeholder: '0',
      odds: getOddsForBetType(QiuseTypes.small),
      betType: QiuseTypes.small,
    },
  ],
  [
    {
      label: t('qiuse.odd'),
      placeholder: '0',
      odds: getOddsForBetType(QiuseTypes.odd),
      betType: QiuseTypes.odd,
    },
    {
      label: t('qiuse.even'),
      placeholder: '0',
      odds: getOddsForBetType(QiuseTypes.even),
      betType: QiuseTypes.even,
    },
  ],
  [
    {
      label: t('qiuse.bigOdd'),
      placeholder: '0',
      odds: getOddsForBetType(QiuseTypes.bigOdd),
      betType: QiuseTypes.bigOdd,
    },
    {
      label: t('qiuse.bigEven'),
      placeholder: '0',
      odds: getOddsForBetType(QiuseTypes.bigEven),
      betType: QiuseTypes.bigEven,
    },
    {
      label: t('qiuse.smallOdd'),
      placeholder: '0',
      odds: getOddsForBetType(QiuseTypes.smallOdd),
      betType: QiuseTypes.smallOdd,
    },
    {
      label: t('qiuse.smallEven'),
      placeholder: '0',
      odds: getOddsForBetType(QiuseTypes.smallEven),
      betType: QiuseTypes.smallEven,
    },
  ],
])
</script>

<template>
  <div
    class="flex w-[355px] flex-col rounded-lg border bg-base-100 px-[10px] pt-[10px]"
    :class="boxClass"
  >
    <template v-for="(group, groupIndex) in groups">
      <div
        v-for="(betItem, betIndex) in group"
        :key="`${betItem.label}-${betIndex}`"
        class="my-[10px] flex items-center justify-between px-[15px] pb-[10px]"
      >
        <span class="min-w-[56px]" :class="textColorClass">
          {{ ballColorText }}{{ betItem.label }}
        </span>
        <div class="flex items-center font-[500] text-[#666666]">
          <QiuseInput :betItem="betItem" :color="color" />
        </div>
        <div class="w-[45px] text-right font-bold text-txt-card-base">{{ betItem.odds }}</div>
      </div>
      <div
        v-if="groupIndex !== groups.length - 1"
        :key="groupIndex"
        class="mb-[10px] h-[1px] bg-gray-300"
      />
    </template>
  </div>
</template>

<style scoped lang="scss">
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
