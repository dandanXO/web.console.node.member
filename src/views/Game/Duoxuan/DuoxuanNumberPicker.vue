<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'

import { useAuthStore, useGameStore, useDuoxuanPlayStore } from '@/stores'
import { DUOXUAN_MAX_NUMS, DUOXUAN_DUOZU_NUMS } from '@/utils/constants'
import { padLeadingZero } from '@/utils/numbers'

interface Props {
  number: number
}

const props = defineProps<Props>()

const selfPlayStore = useDuoxuanPlayStore()
const gameStore = useGameStore()
const authStore = useAuthStore()
const { qiuseSets } = storeToRefs(gameStore)

const paddedNumber = computed(() => padLeadingZero(props.number, 2))
const rateChange = computed(() => selfPlayStore.getNumberRateChange(paddedNumber.value))
const displayRate = computed(() => selfPlayStore.getNumberDisplayRate(paddedNumber.value))
const isDisabled = computed(() => selfPlayStore.isNumberDisabled(paddedNumber.value))

const rateDisplayClasses = computed(() => {
  if (rateChange.value.isZero()) return 'text-wave-blue'
  const isOddsGamePositive = authStore.isOddsMode && !rateChange.value.isPositive()
  const isCostGamePositive = !authStore.isOddsMode && rateChange.value.isPositive()
  return isOddsGamePositive || isCostGamePositive ? 'text-wave-red' : 'text-wave-green'
})

const isSelected = computed(() => {
  if (selfPlayStore.isDuoxuanFuxuan) {
    return selfPlayStore.selectedNumbersSet.has(props.number)
  }

  if (selfPlayStore.isDuoxuanDuozu) {
    return selfPlayStore.getCurrentDuozuNumberSet().includes(props.number)
  }

  return false
})

const isWarning = computed(() => gameStore.warningNumbersSet.has(props.number))

const color = computed<string>(() => {
  if (qiuseSets.value.red.has(props.number)) {
    return 'wave-red'
  } else if (qiuseSets.value.blue.has(props.number)) {
    return 'wave-blue'
  } else {
    return 'wave-green'
  }
})

const containerBgColor = computed(() => {
  if (isDisabled.value) {
    return 'bg-txt-attention-disable'
  } else if (isSelected.value) {
    return 'bg-txt-attention-light'
  } else {
    return 'bg-white'
  }
})

const handleToggleFuxuanNumber = (number: number) => {
  const maxPeng = DUOXUAN_MAX_NUMS[selfPlayStore.currentDuoxuanId]
  const reachLimit = selfPlayStore.selectedNumbersSet.size >= maxPeng
  const hasNumber = selfPlayStore.selectedNumbersSet.has(number)
  if (reachLimit && !hasNumber) return

  selfPlayStore.toggleSelectedNumber(number)
}

const handleToggleDuozuNumber = (number: number) => {
  selfPlayStore.toggleDuozuSelectedNumber(number)

  const duozuSetNum = DUOXUAN_DUOZU_NUMS[selfPlayStore.currentDuoxuanId]
  const currentSet = selfPlayStore.getCurrentDuozuNumberSet()
  if (currentSet.length === duozuSetNum) {
    selfPlayStore.currentDuozuNumberSetIndex++
    selfPlayStore.duozuSelectedSets.push([])
  }
}

const handleToggleNumber = (number: number) => {
  if (selfPlayStore.isDuoxuanFuxuan) {
    handleToggleFuxuanNumber(number)
  } else if (selfPlayStore.isDuoxuanDuozu) {
    handleToggleDuozuNumber(number)
  }
}
</script>
<template>
  <div
    class="flex min-h-[48px] cursor-pointer items-center justify-start border-b-[1px] border-r-[1px] border-[#ECECEC]"
    :class="[
      `${containerBgColor}`,
      {
        'pointer-events-none': isDisabled,
        'hover:bg-txt-attention-normal': !isDisabled,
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
      {{ displayRate }}
    </div>
  </div>
</template>
<style scoped lang="scss"></style>
