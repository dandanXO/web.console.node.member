<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'

import { qiuseSets } from '@/utils/constants'
import { padLeadingZero } from '@/utils/numbers'
import { useGameStore, useXingpengPlayStore } from '@/stores'
import type { XingpengBetCountType } from '@/types'

import XingpengNumberChangeRow from './XingpengNumberChangeRow.vue'

interface Props {
  number: number
}

const props = defineProps<Props>()

const inputRef = ref<HTMLInputElement>()

const gameStore = useGameStore()
const selfPlayStore = useXingpengPlayStore()

const { toggleSelectedNumber, togglePillarNumber } = gameStore

const { selectedNumbersSet, warningNumbersSet, currentPillarIndex, numberPillarMap } =
  storeToRefs(gameStore)

const isSelected = computed<boolean>(() => {
  if (selfPlayStore.isZhupengLike) {
    return numberPillarMap.value[props.number] === currentPillarIndex.value
  } else {
    return selectedNumbersSet.value.has(props.number)
  }
})

const isNumberEnabled = computed<boolean>(() => {
  return true
  // TODO: SL-542
  // return selfPlayStore.isXingpengNumberEnabled(currentXingpengNavId.value, padLeadingZero(props.number, 2))
})

const isDisabled = computed<boolean>(() => {
  if (selfPlayStore.isZhupengLike) {
    const hasPillarIndex = numberPillarMap.value[props.number] !== undefined
    return hasPillarIndex && numberPillarMap.value[props.number] !== currentPillarIndex.value
  }

  return false
})

const isWarning = computed<boolean>(() => warningNumbersSet.value.has(props.number))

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
  if (!isNumberEnabled.value) {
    return 'bg-txt-attention-disable'
  } else if (isDisabled.value) {
    return 'bg-[#5F5F5F4D]'
  } else if (isSelected.value) {
    return 'bg-txt-attention-light'
  } else {
    return 'bg-white'
  }
})

const activeBetCountTypes = computed<XingpengBetCountType[]>(() => {
  if (selfPlayStore.isShuangxingLianzhupeng) return ['XINGPENG3']
  if (selfPlayStore.isShuanglianpeng) return ['XINGPENG4']
  if (selfPlayStore.isThreeZhongTwo) return ['3ZHONG2', '3ZHONG3']
  if (selfPlayStore.isTwoZhongTe) return ['2ZHONG_TE', '2ZHONG2']
  return ['XINGPENG2', 'XINGPENG3', 'XINGPENG4', 'XINGPENG5']
})

const handleToggleNumber = (idx: number) => {
  if (selfPlayStore.isZhupengLike) {
    togglePillarNumber(idx)
  } else {
    toggleSelectedNumber(idx)
  }

  // Auto focus on selection
  if (isSelected.value) {
    inputRef.value?.focus()
  }
}
</script>
<template>
  <div
    class="group dropdown dropdown-hover flex min-h-[48px] w-full items-center justify-start gap-3 border-b-[1px] border-r-[1px] border-[#ECECEC]"
    :class="`${containerBgColor}`"
  >
    <!-- 球號 -->
    <div
      class="flex w-full cursor-pointer items-center justify-center self-stretch p-1"
      :class="{
        'pointer-events-none': !isNumberEnabled || isDisabled,
        'group-hover:bg-txt-attention-normal': isNumberEnabled && !isDisabled,
      }"
      @click="handleToggleNumber(number)"
    >
      <div
        class="relative flex h-[30px] w-[30px] items-center justify-center rounded-full text-[20px] font-[700]"
        :class="[`bg-${color}`, { 'text-[#CFCFCF]': isDisabled }]"
      >
        {{ padLeadingZero(number, 2) }}

        <div
          v-show="isWarning"
          class="absolute right-[-10px] top-[-10px] flex h-[15px] w-[15px] items-center justify-center"
        >
          <img class="h-full w-full" src="@/assets/images/warning-icon.svg" alt="Warning" />
        </div>
      </div>
    </div>

    <ul
      tabindex="0"
      class="dropdown-content pointer-events-none left-1/2 top-1/2 z-[1] flex w-max translate-x-1/3 flex-col gap-[2px] rounded bg-bw-100 px-[15px] py-[10px] text-[13px] shadow-[0_4px_16px_0_rgba(0,0,0,0.5)]"
    >
      <div class="mb-[5px] flex items-center">
        <span class="font-bold text-txt-card-tit">{{ gameStore.currentGameSetting?.name }}</span>
        <span class="mx-1 font-bold text-txt-attention-disable">|</span>
        <span class="mr-1 font-bold text-txt-attention">{{ padLeadingZero(number, 2) }}</span>
      </div>

      <XingpengNumberChangeRow
        :play="play"
        :number="number"
        v-for="play in activeBetCountTypes"
        :key="play"
      />
    </ul>
  </div>
</template>
