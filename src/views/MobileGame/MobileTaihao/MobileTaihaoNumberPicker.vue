<script setup lang="ts">
import { computed } from 'vue'
import BigNumber from 'bignumber.js'

import { useAuthStore, useTaihaoPlayStore } from '@/stores'
// TODO: 可以改用 MobileNumberPicker 搭配這個 composable
// import { useNumberRateObject } from '@/composables'
import { padLeadingZero, toFixedWithoutTrailingZero } from '@/utils/numbers'

interface Props {
  number: number
}

const props = defineProps<Props>()

const paddedNumber = computed(() => padLeadingZero(props.number, 2))

// const { rate } = useNumberRateObject({
//   rewardRateObj: computed(() => selfPlayStore.playStepMap[paddedNumber.value]?.reward_rate),
//   retainRateObj: computed(() => selfPlayStore.playStepMap[paddedNumber.value]?.retain_rate),
// })

const selfPlayStore = useTaihaoPlayStore()
const authStore = useAuthStore()

const isSelected = computed<boolean>(() => selfPlayStore.selectedNumbersSet.has(props.number))

const rewardRateObj = computed(() => {
  return selfPlayStore.playStepMap[paddedNumber.value]?.reward_rate
})

const retainRateObj = computed(() => {
  return selfPlayStore.playStepMap[paddedNumber.value]?.retain_rate
})

const rewardRate = computed<string>(() => {
  if (!rewardRateObj.value) return ''

  const baseBn = new BigNumber(rewardRateObj.value.base)
  const changeBn0 = new BigNumber(rewardRateObj.value.change0)
  const changeBn1 = new BigNumber(rewardRateObj.value.change1)
  const changeBn = changeBn0.plus(changeBn1)

  return baseBn.plus(changeBn).toString()
})

const retainRate = computed<string>(() => {
  if (!retainRateObj.value) return ''

  const baseBn = new BigNumber(retainRateObj.value.base)
  const changeBn0 = new BigNumber(retainRateObj.value.change0)
  const changeBn1 = new BigNumber(retainRateObj.value.change1)
  const changeBn = changeBn0.plus(changeBn1)

  return baseBn.plus(changeBn).toString()
})

const isNumberEnabled = computed<boolean>(() => {
  return selfPlayStore.playStepMap[paddedNumber.value]?.enabled || false
})

// TODO: 從後端取得被特殊標記的球號
const isMarked = computed(() => props.number === 2)

const ballClass = computed(() => {
  return [
    'bg-gradient-to-b from-[#3F78CE] to-[#3F78CE]',
    'border border-[#4A9BF9]',
    { '!border-[3px] !border-[#FFEC87]': isSelected.value },
  ]
})

const rateClass = computed(() => {
  return ['text-wave-blue', { '!bg-txt-attention-disable ': !isNumberEnabled.value }]
})

const handleToggleNumber = (index: number) => {
  selfPlayStore.toggleSelectedNumber(index)
}
</script>

<template>
  <div
    :class="{ 'pointer-events-none': !isNumberEnabled }"
    @click="handleToggleNumber(number)"
    class="relative flex h-[56px] w-[63px] pt-4"
  >
    <div
      class="absolute left-1/2 flex h-[33px] w-[35px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[20px] font-black shadow-[0_0_4px_0_#00000040]"
      :class="ballClass"
      style="font-family: Arial Black"
    >
      {{ paddedNumber }}

      <div
        v-if="isMarked"
        class="absolute bottom-0 left-1/2 h-[7px] w-[7px] -translate-x-1/2 translate-y-1 rounded-full bg-[#FBCC2D]"
      ></div>
    </div>

    <div
      class="h-[40px] w-full rounded-[3px] bg-white px-1 pb-[1px] pt-[20px] text-center font-roboto text-[15px] font-black shadow-[0_0_4px_0_#FFFFFFBD]"
      :class="rateClass"
    >
      {{ toFixedWithoutTrailingZero(authStore.isOddsMode ? rewardRate : retainRate, 2) }}
    </div>
  </div>
</template>
