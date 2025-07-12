<script setup lang="ts">
import { ref, computed } from 'vue'
import BigNumber from 'bignumber.js'

import { padLeadingZero, toFixedWithoutTrailingZero } from '@/utils/numbers'
import { useAuthStore, useTewei3PlayStore } from '@/stores'
import { getValidRateChangeBn } from '@/utils/rate'

const props = defineProps<{
  number: number
  tabIndex: number
}>()

const authStore = useAuthStore()
const selfPlayStore = useTewei3PlayStore()

const inputRef = ref<HTMLInputElement>()

const currentNumber = computed<number>(() => props.tabIndex * 100 + props.number)
const paddedNumber = computed(() => padLeadingZero(currentNumber.value, 3))

const isNumberEnabled = computed<boolean>(() => {
  return !!selfPlayStore.playStepMap[paddedNumber.value]?.enabled
})

const handleToggleNumber = () => {
  if (!isNumberEnabled.value) return

  selfPlayStore.toggleSelectedNumber(currentNumber.value)
  if (isSelected.value) inputRef.value?.focus()
}

const isSelected = computed<boolean>(() =>
  selfPlayStore.selectedNumbersSet.has(currentNumber.value),
)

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

const rateDisplayClasses = computed(() => {
  if (
    (authStore.isOddsMode && !rewardRateObj.value) ||
    (!authStore.isOddsMode && !retainRateObj.value)
  )
    return ''

  const changeBn = getValidRateChangeBn(
    authStore.isOddsMode ? rewardRateObj.value : retainRateObj.value,
  )

  return changeBn.isZero()
    ? 'text-wave-blue'
    : (authStore.isOddsMode ? !changeBn.isPositive() : changeBn.isPositive())
      ? 'text-wave-red'
      : 'text-wave-green'
})

const displayRate = computed(() => {
  const rate = authStore.isOddsMode ? rewardRate.value : retainRate.value

  // 當個位數賠率超出 4 位數時，不顯示小數點，以防球號變形
  if (Number(rate) >= 1000) {
    return toFixedWithoutTrailingZero(rate, 0)
  }

  return toFixedWithoutTrailingZero(rate, 2)
})
</script>

<template>
  <div
    @click="handleToggleNumber"
    :class="[
      isSelected ? 'bg-txt-attention-light' : null,
      !isNumberEnabled ? '!bg-txt-attention-disable' : null,
    ]"
    class="flex w-[94px] cursor-pointer items-center justify-between border-b-[1px] border-r-[1px] border-[#ECECEC] px-[4px] py-[7px]"
  >
    <div
      class="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-wave-blue font-montserrat text-[13px] font-[700] text-white"
    >
      {{ padLeadingZero(currentNumber, 3) }}
    </div>
    <div class="font-montserrat text-[16px] font-[700]" :class="rateDisplayClasses">
      {{ displayRate }}
    </div>
  </div>
</template>
