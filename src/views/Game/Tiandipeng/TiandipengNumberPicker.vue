<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'

import { padLeadingZero } from '@/utils/numbers'
import { useGameStore, useTiandipengPlayStore } from '@/stores'
import type { TiandipengBetCountType } from '@/types'

import TiandipengNumberChangeRow from './TiandipengNumberChangeRow.vue'

interface Props {
  number: number
}

const props = defineProps<Props>()

const inputRef = ref<HTMLInputElement>()

const selfPlayStore = useTiandipengPlayStore()
const gameStore = useGameStore()
const { qiuseSets } = storeToRefs(gameStore)

const paddedNumber = computed(() => padLeadingZero(props.number, 2))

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
  return !selfPlayStore.isTiandipengNumberAllDisabled(paddedNumber.value)
})

const isNumberSelectedByOtherPillar = computed<boolean>(() =>
  selfPlayStore.isNumberSelectedByOtherPillar(props.number),
)

const isWarning = computed<boolean>(() => gameStore.warningNumbersSet.has(props.number))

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
  if (!isNumberAllDisabled.value) {
    return 'bg-txt-attention-disable'
  } else if (isNumberSelectedByOtherPillar.value) {
    return 'bg-[#5F5F5F4D]'
  } else if (isSelected.value) {
    return 'bg-txt-attention-light'
  } else {
    return 'bg-white'
  }
})

const activeBetCountTypes = computed<TiandipengBetCountType[]>(() => {
  // TODO: 加上特串
  return ['TIANDIPENG2', 'TIANDIPENG3']
})

const handleToggleNumber = (idx: number) => {
  if (selfPlayStore.isTianZhupengLike) {
    selfPlayStore.togglePillarNumber(idx)
  } else {
    selfPlayStore.toggleSelectedNumber(idx)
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
        'pointer-events-none': !isNumberAllDisabled || isNumberSelectedByOtherPillar,
        'group-hover:bg-txt-attention-normal':
          isNumberAllDisabled && !isNumberSelectedByOtherPillar,
      }"
      @click="handleToggleNumber(number)"
    >
      <div
        class="relative flex h-[30px] w-[30px] items-center justify-center rounded-full text-[20px] font-[700]"
        :class="[`bg-${color}`, { 'text-[#CFCFCF]': isNumberSelectedByOtherPillar }]"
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

    <ul
      tabindex="0"
      class="dropdown-content left-1/2 top-1/2 z-[1] flex w-max translate-x-1/3 flex-col gap-[2px] rounded bg-bw-100 px-[15px] py-[10px] text-[13px] shadow-[0_4px_16px_0_rgba(0,0,0,0.5)]"
    >
      <div class="mb-[5px] flex items-center">
        <span class="font-bold text-txt-card-tit">{{ gameStore.currentGameSetting?.name }}</span>
        <span class="mx-1 font-bold text-txt-attention-disable">|</span>
        <span class="mr-1 font-bold text-txt-attention">{{ paddedNumber }}</span>
        <span class="font-bold text-txt-card-tit">{{ $t('tiandipengNumberPicker.number') }}</span>
      </div>

      <TiandipengNumberChangeRow
        :play="play"
        :number="number"
        v-for="play in activeBetCountTypes"
        :key="play"
      />
    </ul>
  </div>
</template>
