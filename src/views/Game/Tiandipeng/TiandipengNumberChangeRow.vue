<script setup lang="ts">
import { computed } from 'vue'
import BigNumber from 'bignumber.js'

import { useAuthStore, useGameStore, useTiandipengPlayStore } from '@/stores'
import starSvg from '@/assets/images/star.svg'
import { padLeadingZero, toFixedWithoutTrailingZero } from '@/utils/numbers'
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

const selfPlayStore = useTiandipengPlayStore()
const authStore = useAuthStore()
const gameStore = useGameStore()

const paddedNumber = computed(() => padLeadingZero(props.number, 2))
const currentPillarType = computed(() =>
  gameStore.currentPillarIndex === 0 ? 'special' : 'general',
)

const rewardRateOpt = computed(() => {
  const rewardOptionMap = selfPlayStore.getTiandipengNumberRewardOptionMap(
    paddedNumber.value,
    currentPillarType.value,
  ) as any
  return rewardOptionMap[props.play] as PlayControlRewardOption | undefined
})

const retainRateOpt = computed(() => {
  const retainOptionMap = selfPlayStore.getTiandipengNumberRetainOptionMap(
    paddedNumber.value,
    currentPillarType.value,
  ) as any
  return retainOptionMap[props.play] as PlayControlRetainOption | undefined
})

const rewardRate = computed(() => {
  const baseBn = new BigNumber(rewardRateOpt.value?.base ?? '0')
  const changeBn0 = new BigNumber(rewardRateOpt.value?.change0 ?? '0')
  const changeBn1 = new BigNumber(rewardRateOpt.value?.change1 ?? '0')
  const changeBn = changeBn0.plus(changeBn1)

  if (baseBn.isZero()) return '--'
  return baseBn.plus(changeBn).toString()
})

const retainRate = computed(() => {
  if (!retainRateOpt.value) return ''
  const baseBn = new BigNumber(retainRateOpt.value.base ?? '0')
  const changeBn0 = new BigNumber(retainRateOpt.value.change0 ?? '0')
  const changeBn1 = new BigNumber(retainRateOpt.value.change1 ?? '0')
  const changeBn = changeBn0.plus(changeBn1)

  if (baseBn.isZero()) return '--'
  return baseBn.plus(changeBn).toString()
})

const noRateOpt = computed(() => {
  return !!rewardRateOpt.value || !!retainRateOpt.value
})

const change = computed(() => {
  const v = authStore.isOddsMode
    ? rewardRateOpt.value?.change0 ?? '0'
    : retainRateOpt.value?.change0 ?? '0'
  return new BigNumber(v)
})

const changeClass = computed(() => {
  if (!noRateOpt.value) return 'text-wave-gray'
  return change.value.isZero()
    ? 'text-wave-blue'
    : (authStore.isOddsMode ? change.value.isNegative() : change.value.isPositive())
      ? 'text-wave-red'
      : 'text-wave-green'
})
</script>

<template>
  <div class="item-center flex gap-2">
    <img :src="starSvg" :alt="starSvg.toString()" />
    <span class="text-txt-card-base">{{ $t(`tiandipengBetCountType.${play}`) }}</span>
    <span class="text-txt-card-base">{{ $t('numberPicker.odds') }}</span>
    <span class="font-roboto font-bold" :class="changeClass">{{
      toFixedWithoutTrailingZero(authStore.isOddsMode ? rewardRate : retainRate, 2)
    }}</span>
  </div>
</template>
