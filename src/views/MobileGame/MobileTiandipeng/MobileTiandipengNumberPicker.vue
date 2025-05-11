<script setup lang="ts">
import { computed } from 'vue'
import BigNumber from 'bignumber.js'

import { useGameStore, useAuthStore, useTiandipengPlayStore } from '@/stores'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'
import type {
  TiandipengBetCountType,
  PlayControlRewardOption,
  PlayControlRetainOption,
} from '@/types'
import { qiuseSets } from '@/utils/constants'
import { useNumberRateObject } from '@/composables'
import MobileNumberPicker from '../MobileNumberPicker.vue'

interface Props {
  number: number
  activeOdds: TiandipengBetCountType
}

const props = defineProps<Props>()

const selfPlayStore = useTiandipengPlayStore()
const gameStore = useGameStore()
const authStore = useAuthStore()

// TODO: 根據狀態二三四五星之一賠率顯示
const { paddedNumber } = useNumberRateObject(computed(() => props.number))

const currentPillarType = computed(() =>
  gameStore.currentPillarIndex === 0 ? 'special' : 'general',
)

const isSelected = computed<boolean>(() => {
  if (selfPlayStore.isTianZhupengLike) {
    return gameStore.numberPillarMap[props.number] === gameStore.currentPillarIndex
  } else {
    return gameStore.selectedNumbersSet.has(props.number)
  }
})

const isNumberEnabled = computed<boolean>(() => {
  return true
  // TODO: SL-542
  // return !selfPlayStore.isTiandipengNumberEnabled(currentTiandipengNavId.value, padLeadingZero(props.number, 2))
})

const isDisabled = computed<boolean>(() => {
  if (selfPlayStore.isTianZhupengLike) {
    const hasPillarIndex = gameStore.numberPillarMap[props.number] !== undefined
    const isPillarNumber = gameStore.numberPillarMap[props.number] === gameStore.currentPillarIndex
    return hasPillarIndex && !isPillarNumber
  }

  return false
})

// TODO: 從後端取得被特殊標記的球號
const isMarked = computed(() => props.number === 2)

const ballBgColor = computed<string>(() => {
  if (qiuseSets.red.has(props.number)) {
    return 'bg-wave-red'
  } else if (qiuseSets.blue.has(props.number)) {
    return 'bg-wave-blue'
  } else {
    return 'bg-wave-green'
  }
})

const ballBdColor = computed<string>(() => {
  if (qiuseSets.red.has(props.number)) {
    return 'border border-[#FF7171]'
  } else if (qiuseSets.blue.has(props.number)) {
    return 'border border-[#4A9BF9]'
  } else {
    return 'border border-[#60B39F]'
  }
})

const ballClass = computed(() => {
  return [
    ballBgColor.value,
    ballBdColor.value,
    { '!border-[3px] !border-[#FFEC87]': isSelected.value },
  ]
})

const handleToggleNumber = (idx: number) => {
  if (selfPlayStore.isTianZhupengLike) {
    gameStore.togglePillarNumber(idx)
  } else {
    gameStore.toggleSelectedNumber(idx)
  }
}

const rewardRateOpt = computed(() => {
  const rewardOptionMap = selfPlayStore.getTiandipengNumberRewardOptionMap(
    paddedNumber.value,
    currentPillarType.value,
  ) as any
  return rewardOptionMap[props.activeOdds] as PlayControlRewardOption | undefined
})

const retainRateOpt = computed(() => {
  const retainOptionMap = selfPlayStore.getTiandipengNumberRetainOptionMap(
    paddedNumber.value,
    currentPillarType.value,
  ) as any
  return retainOptionMap[props.activeOdds] as PlayControlRetainOption | undefined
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
  const v0 = authStore.isOddsMode
    ? rewardRateOpt.value?.change0 ?? '0'
    : retainRateOpt.value?.change0 ?? '0'
  const v1 = authStore.isOddsMode
    ? rewardRateOpt.value?.change1 ?? '0'
    : retainRateOpt.value?.change1 ?? '0'
  return new BigNumber(v0).plus(v1)
})

const changeClass = computed(() => {
  if (isDisabled.value) return '!bg-txt-attention-disable'
  if (!noRateOpt.value) return 'text-wave-gray'

  return change.value.isZero()
    ? 'text-wave-blue'
    : (authStore.isOddsMode ? change.value.isNegative() : change.value.isPositive())
      ? 'text-wave-red'
      : 'text-wave-green'
})

const rate = computed(() =>
  toFixedWithoutTrailingZero(authStore.isOddsMode ? rewardRate.value : retainRate.value, 2),
)
</script>

<template>
  <MobileNumberPicker
    :rate="rate"
    :disabled="!isNumberEnabled"
    :marked="isMarked"
    :number="paddedNumber"
    :selected="isSelected"
    :ball-class="ballClass"
    :rate-class="changeClass"
    @click="handleToggleNumber(number)"
  />
</template>
