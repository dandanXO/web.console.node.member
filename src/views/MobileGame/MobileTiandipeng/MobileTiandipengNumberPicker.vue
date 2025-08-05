<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'

import { useTiandipengPlayStore, useGameStore } from '@/stores'
import { padLeadingZero } from '@/utils/numbers'
import type {
  TiandipengBetCountType,
  PlayControlRewardOption,
  PlayControlRetainOption,
} from '@/types'
import { useNumberRateObject } from '@/composables'
import MobileNumberPicker from '../MobileNumberPicker.vue'

interface Props {
  number: number
  activeOdds: TiandipengBetCountType
}

const props = defineProps<Props>()

const selfPlayStore = useTiandipengPlayStore()
const gameStore = useGameStore()
const { qiuseSets } = storeToRefs(gameStore)

const { rate, rateTextColor } = useNumberRateObject({
  rewardRateObj: computed(() => {
    const rewardOptionMap = selfPlayStore.getTiandipengNumberRewardOptionMap(
      paddedNumber.value,
      currentPillarType.value,
    ) as any
    return rewardOptionMap[props.activeOdds] as PlayControlRewardOption | undefined
  }),
  retainRateObj: computed(() => {
    const retainOptionMap = selfPlayStore.getTiandipengNumberRetainOptionMap(
      paddedNumber.value,
      currentPillarType.value,
    ) as any
    return retainOptionMap[props.activeOdds] as PlayControlRetainOption | undefined
  }),
})

const paddedNumber = computed(() => padLeadingZero(props.number, 2))

const currentPillarType = computed(() =>
  selfPlayStore.currentPillarIndex === 0 ? 'special' : 'general',
)

const isSelected = computed<boolean>(() => {
  if (selfPlayStore.isTianZhupengLike) {
    // 特碼
    if (selfPlayStore.currentPillarIndex === 0)
      return selfPlayStore.specialPillarNumbers.includes(props.number)
    // 正碼
    return selfPlayStore.generalPillarMap[props.number] === selfPlayStore.currentPillarIndex
  } else {
    return selfPlayStore.selectedNumbersSet.has(props.number)
  }
})

const isNumberAllDisabled = computed<boolean>(() => {
  return selfPlayStore.isTiandipengNumberAllDisabled(paddedNumber.value)
})

const isNumberSelectedByOtherPillar = computed<boolean>(() =>
  selfPlayStore.isNumberSelectedByOtherPillar(props.number),
)

// TODO: 從後端取得被特殊標記的球號
const isMarked = computed(() => props.number === 2)

const ballBgColor = computed<string>(() => {
  if (qiuseSets.value.red.has(props.number)) {
    return 'bg-wave-red'
  } else if (qiuseSets.value.blue.has(props.number)) {
    return 'bg-wave-blue'
  } else {
    return 'bg-wave-green'
  }
})

const ballBdColor = computed<string>(() => {
  if (qiuseSets.value.red.has(props.number)) {
    return 'border border-[#FF7171]'
  } else if (qiuseSets.value.blue.has(props.number)) {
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

const rateClass = computed(() => {
  return [
    rateTextColor.value,
    {
      '!bg-txt-attention-disable ':
        isNumberAllDisabled.value || isNumberSelectedByOtherPillar.value,
    },
  ]
})

const handleToggleNumber = (idx: number) => {
  if (selfPlayStore.isTianZhupengLike) {
    selfPlayStore.togglePillarNumber(idx)
  } else {
    selfPlayStore.toggleSelectedNumber(idx)
  }
}
</script>

<template>
  <MobileNumberPicker
    :rate="rate"
    :disabled="isNumberSelectedByOtherPillar || isNumberAllDisabled"
    :marked="isMarked"
    :number="paddedNumber"
    :selected="isSelected"
    :ball-class="ballClass"
    :rate-class="rateClass"
    @click="handleToggleNumber(number)"
  />
</template>
