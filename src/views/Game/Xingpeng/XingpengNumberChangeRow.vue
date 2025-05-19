<script setup lang="ts">
import { computed } from 'vue'
import BigNumber from 'bignumber.js'

import { useAuthStore, useXingpengPlayStore } from '@/stores'
import starSvg from '@/assets/images/star.svg'
import { padLeadingZero, toFixedWithoutTrailingZero } from '@/utils/numbers'
import type {
  PlayControlRetainOption,
  PlayControlRewardOption,
  XingpengBetCountType,
} from '@/types'

interface Props {
  number: number
  play: XingpengBetCountType
}

const props = defineProps<Props>()

const selfPlayStore = useXingpengPlayStore()
const authStore = useAuthStore()

const paddedNumber = computed(() => padLeadingZero(props.number, 2))

const rewardRateOpt = computed(() => {
  const rewardOptionMap = selfPlayStore.getXingpengNumberRewardOptionMap(paddedNumber.value) as any
  return rewardOptionMap[props.play] as PlayControlRewardOption | undefined
})

const retainRateOpt = computed(() => {
  const retainOptionMap = selfPlayStore.getXingpengNumberRetainOptionMap(paddedNumber.value) as any
  return retainOptionMap[props.play] as PlayControlRetainOption | undefined
})

const noRateOpt = computed(() => {
  return !!rewardRateOpt.value || !!retainRateOpt.value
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
  const baseBn = new BigNumber(retainRateOpt.value?.base ?? '0')
  const changeBn0 = new BigNumber(retainRateOpt.value?.change0 ?? '0')
  const changeBn1 = new BigNumber(retainRateOpt.value?.change1 ?? '0')
  const changeBn = changeBn0.plus(changeBn1)

  if (baseBn.isZero()) return '--'
  return baseBn.plus(changeBn).toString()
})

const change = computed(() => {
  const v0 = authStore.isOddsMode
    ? rewardRateOpt.value?.change0 ?? '0'
    : retainRateOpt.value?.change0 ?? '0'
  const v1 = authStore.isOddsMode
    ? rewardRateOpt.value?.change1 ?? '0'
    : retainRateOpt.value?.change1 ?? '0'

  return new BigNumber(v0).plus(v1)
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
    <span class="text-txt-card-base">{{ $t(`xingpengBetCountType.${play}`) }}</span>
    <span class="text-txt-card-base">{{ $t('numberPicker.odds') }}</span>
    <span class="font-roboto font-bold" :class="changeClass">
      {{ toFixedWithoutTrailingZero(authStore.isOddsMode ? rewardRate : retainRate, 2) }}
    </span>
  </div>
</template>
