<script setup lang="ts">
import { computed } from 'vue'
import BigNumber from 'bignumber.js'

import { useGameStore } from '@/stores'
import { qiuseSets, DUOXUAN_MAX_NUMS } from '@/utils/constants'
import { padLeadingZero, toFixedWithoutTrailingZero } from '@/utils/numbers'

interface Props {
  number: number
}

const props = defineProps<Props>()

const paddedNumber = computed(() => padLeadingZero(props.number, 2))

const gameStore = useGameStore()

const rewardRateOpt = computed(() =>
  gameStore.getDuoxuanNumberRewardOptionMap(gameStore.currentDuoxuanId, paddedNumber.value),
)

const rewardRate = computed(() => {
  if (!rewardRateOpt.value) return ''

  const baseBn = new BigNumber(rewardRateOpt.value.base)
  const changeBn = new BigNumber(rewardRateOpt.value.change0)
  return baseBn.plus(changeBn).toString()
})

const retainRateOpt = computed(() =>
  gameStore.getDuoxuanNumberRetainOptionMap(gameStore.currentDuoxuanId, paddedNumber.value),
)

const retainRate = computed(() => {
  if (!retainRateOpt.value) return ''

  const baseBn = new BigNumber(retainRateOpt.value.base)
  const changeBn = new BigNumber(retainRateOpt.value.change0)
  return baseBn.plus(changeBn).toString()
})

const rateDisplayClasses = computed(() => {
  if (
    (gameStore.isOddsGame && !rewardRateOpt.value) ||
    (!gameStore.isOddsGame && !retainRateOpt.value)
  )
    return ''

  const changeBn = new BigNumber(
    gameStore.isOddsGame
      ? rewardRateOpt.value?.change0 || '0'
      : retainRateOpt.value?.change0 || '0',
  )

  return changeBn.isZero()
    ? 'text-wave-blue'
    : (gameStore.isOddsGame ? !changeBn.isPositive() : changeBn.isPositive())
      ? 'text-wave-red'
      : 'text-wave-green'
})

const isSelected = computed(() => gameStore.selectedNumbersSet.has(props.number))

const isLocked = computed(() => {
  return !gameStore.isDuoxuanNumberEnabled(gameStore.currentDuoxuanId, paddedNumber.value)
})

const isWarning = computed(() => gameStore.warningNumbersSet.has(props.number))

const color = computed<string>(() => {
  if (qiuseSets.red.has(props.number)) {
    return 'wave-red'
  } else if (qiuseSets.blue.has(props.number)) {
    return 'wave-blue'
  } else {
    return 'wave-green'
  }
})

const containerBgColor = computed(() => {
  if (isLocked.value) {
    return 'bg-txt-attention-disable'
  } else if (isSelected.value) {
    return 'bg-txt-attention-light'
  } else {
    return 'bg-white'
  }
})

const handleToggleNumber = (idx: number) => {
  const maxPeng = DUOXUAN_MAX_NUMS[gameStore.currentDuoxuanId]
  const reachLimit = gameStore.selectedNumbersSet.size >= maxPeng
  const hasNumber = gameStore.selectedNumbersSet.has(idx)
  if (reachLimit && !hasNumber) return

  gameStore.toggleSelectedNumber(idx)
}
</script>
<template>
  <div
    class="flex min-h-[48px] cursor-pointer items-center justify-start border-b-[1px] border-r-[1px] border-[#ECECEC]"
    :class="[
      `${containerBgColor}`,
      {
        'pointer-events-none': isLocked,
        'hover:bg-txt-attention-normal': !isLocked,
      },
    ]"
    @click="handleToggleNumber(number)"
  >
    <!-- 球號 -->
    <div class="flex min-w-[45px] items-center justify-center self-stretch">
      <div
        class="relative flex h-[32px] w-[32px] items-center justify-center rounded-full text-[20px] font-[700]"
        :class="`bg-${color}`"
      >
        {{ paddedNumber }}

        <div
          v-show="isWarning"
          class="absolute right-[-10px] top-[-10px] flex h-[15px] w-[15px] items-center justify-center"
        >
          <img class="h-full w-full" src="@/assets/images/warning-icon.svg" alt="Warning" />
        </div>
      </div>
    </div>

    <!-- 本金 (信用版) or 賠率 (現金版) -->
    <div
      class="flex min-w-[148px] items-center justify-center p-1 text-[16px] font-[700]"
      :class="rateDisplayClasses"
    >
      {{ toFixedWithoutTrailingZero(gameStore.isOddsGame ? rewardRate : retainRate, 2) }}
    </div>
  </div>
</template>
<style scoped lang="scss"></style>
