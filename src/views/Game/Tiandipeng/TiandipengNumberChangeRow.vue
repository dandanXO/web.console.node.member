<script setup lang="ts">
import { computed } from 'vue'
import BigNumber from 'bignumber.js'
import { useGameStore } from '@/stores'
import starSvg from '@/assets/images/star.svg'
import { padLeadingZero } from '@/utils/numbers'
import type {
  PlayControlRetainOption,
  PlayControlRewardOption,
  TiandipengBetCountType,
} from '@/types'

interface Props {
  number: number
  play: TiandipengBetCountType
}

const props = defineProps<Props>()

const gameStore = useGameStore()

const paddedNumber = computed(() => padLeadingZero(props.number, 2))

const rewardRateOpt = computed(() => {
  const rewardOptionMap = gameStore.getTiandipengNumberRewardOptionMap(paddedNumber.value) as any
  return rewardOptionMap[props.play] as PlayControlRewardOption | undefined
})

const retainRateOpt = computed(() => {
  const retainOptionMap = gameStore.getTiandipengNumberRetainOptionMap(paddedNumber.value) as any
  return retainOptionMap[props.play] as PlayControlRetainOption | undefined
})

const noRateOpt = computed(() => {
  return !!rewardRateOpt.value || !!retainRateOpt.value
})

const change = computed(() => {
  const v = gameStore.isOddsGame
    ? rewardRateOpt.value?.change0 ?? '0'
    : retainRateOpt.value?.change0 ?? '0'
  return new BigNumber(v)
})

const changeText = computed(() => {
  if (!noRateOpt.value) return '--'
  const prefix = change.value.isPositive() || change.value.isZero() ? '+' : ''
  return prefix + change.value.toFixed(1) // 取到小數點後一位(toFixed會做四捨五入)
})

const changeClass = computed(() => {
  if (!noRateOpt.value) return 'text-wave-gray'
  return change.value.isZero()
    ? 'text-wave-blue'
    : (gameStore.isOddsGame ? change.value.isNegative() : change.value.isPositive())
      ? 'text-wave-red'
      : 'text-wave-green'
})
</script>

<template>
  <div class="item-center flex gap-2">
    <img :src="starSvg" :alt="starSvg.toString()" />
    <span class="text-txt-card-base">{{ $t(`tiandipengBetCountType.${play}`) }}</span>
    <span class="text-txt-card-base">{{ $t('tiandipengNumberPicker.baseAdjust') }}</span>
    <span class="font-roboto font-bold" :class="changeClass">{{ changeText }}</span>
  </div>
</template>
