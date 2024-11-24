<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'

import starSvg from '@/assets/images/star.svg'
import { qiuseSets, xingpengBetCountTypes } from '@/utils/constants'
import { padLeadingZero } from '@/utils/numbers'
import { useGameStore } from '@/stores'

interface Props {
  number: number
}

const props = defineProps<Props>()

const inputRef = ref<HTMLInputElement>()

const gameStore = useGameStore()
const { toggleSelectedNumber, togglePillarNumber } = gameStore
const {
  isZhupengLike,
  selectedNumbersSet,
  warningNumbersSet,
  currentPillarIndex,
  numberPillarMap,
} = storeToRefs(gameStore)

const isSelected = computed<boolean>(() => {
  if (isZhupengLike.value) {
    return numberPillarMap.value[props.number] === currentPillarIndex.value
  } else {
    return selectedNumbersSet.value.has(props.number)
  }
})

const isLocked = computed<boolean>(() => {
  return false
  // !playControlRenderOptionMap.value.get(padLeadingZero(props.number, 2))?.enabled
})

const isDisabled = computed<boolean>(() => {
  if (isZhupengLike.value) {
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
  if (isLocked.value) {
    return 'bg-txt-attention-disable'
  } else if (isDisabled.value) {
    return 'bg-[#5F5F5F4D]'
  } else if (isSelected.value) {
    return 'bg-txt-attention-light'
  } else {
    return 'bg-white'
  }
})

const activeBetCountTypes = computed(() => {
  if (gameStore.isShuangxingLianzhupeng)
    return xingpengBetCountTypes.filter((p) => p.id === '3XING')

  if (gameStore.isShuanglianpeng) return xingpengBetCountTypes.filter((p) => p.id === '4XING')

  if (gameStore.isThreeZhongTwo)
    return xingpengBetCountTypes.filter((p) => ['3ZHONG2', '3ZHONG3'].includes(p.id))

  if (gameStore.isTwoZhongTe)
    return xingpengBetCountTypes.filter((p) => ['2ZHONG_TE', '2ZHONG2'].includes(p.id))

  return xingpengBetCountTypes.filter((p) => ['2XING', '3XING', '4XING'].includes(p.id))
})

const handleToggleNumber = (idx: number) => {
  if (isZhupengLike.value) {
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
        'pointer-events-none': isLocked || isDisabled,
        'group-hover:bg-txt-attention-normal': !isLocked && !isDisabled,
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
      class="dropdown-content left-1/2 top-1/2 z-[1] flex w-max translate-x-1/3 flex-col gap-[2px] rounded bg-bw-100 px-[15px] py-[10px] text-[13px] shadow-[0_4px_16px_0_rgba(0,0,0,0.5)]"
    >
      <div class="mb-[5px] flex items-center">
        <span class="font-bold text-txt-card-tit">{{ gameStore.currentGameInfo?.name }}</span>
        <span class="mx-1 font-bold text-txt-attention-disable">|</span>
        <span class="mr-1 font-bold text-txt-attention">{{ padLeadingZero(number, 2) }}</span>
        <span class="font-bold text-txt-card-tit">{{ $t('xingpengNumberPicker.number') }}</span>
      </div>

      <div class="item-center flex gap-2" v-for="play in activeBetCountTypes" :key="play.id">
        <img :src="starSvg" :alt="starSvg.toString()" />
        <span class="text-txt-card-base">{{ play.title }}</span>
        <span class="text-txt-card-base">{{ $t('xingpengNumberPicker.baseAdjust') }}</span>
        <span class="font-roboto font-bold text-txt-card-base">+8.4</span>
      </div>
    </ul>
  </div>
</template>
