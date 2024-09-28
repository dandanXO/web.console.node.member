<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'

import { ballColorSets } from '@/utils/constants'
import { padLeadingZero } from '@/utils/numbers'
import { useGameStore } from '@/stores'

interface Props {
  number: number
}

const props = defineProps<Props>()

const inputRef = ref<HTMLInputElement>()

const gameStore = useGameStore()
const { toggleSelectedNumber } = gameStore
const { selectedNumbersSet, warningNumbersSet, playControlRenderOptionMap } = storeToRefs(gameStore)

const isSelected = computed<boolean>(() => selectedNumbersSet.value.has(props.number))
const isLocked = computed<boolean>(
  () => false,
  // () => !playControlRenderOptionMap.value.get(padLeadingZero(props.number, 2))?.enabled,
)
const isWarning = computed<boolean>(() => warningNumbersSet.value.has(props.number))

const ballColor = computed<string>(() => {
  if (ballColorSets.red.has(props.number)) {
    return 'wave-red'
  } else if (ballColorSets.blue.has(props.number)) {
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
  toggleSelectedNumber(idx)

  // Auto focus on selection
  if (isSelected.value) {
    inputRef.value?.focus()
  }
}
</script>
<template>
  <div
    class="flex min-h-[48px] w-full items-center justify-start gap-3 border-b-[1px] border-r-[1px] border-[#ECECEC]"
    :class="`${containerBgColor}`"
  >
    <!-- 球號 -->
    <div
      class="flex w-full cursor-pointer items-center justify-center self-stretch p-1 hover:bg-txt-attention-normal"
      :class="isLocked ? 'pointer-events-none' : ''"
      @click="handleToggleNumber(number)"
    >
      <div
        class="relative flex h-[30px] w-[30px] items-center justify-center rounded-full text-[20px] font-[700]"
        :class="`bg-${ballColor}`"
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
  </div>
</template>
<style scoped lang="scss">
/** 隱藏 input tag type=number 瀏覽器預設 style */
input {
  -webkit-box-sizing: border-box; /* Safari/Chrome, other WebKit */
  -moz-box-sizing: border-box; /* Firefox, other Gecko */
  box-sizing: border-box; /* Opera/IE 8+ */
}

/** 隱藏 input tag type=number 瀏覽器預設 style */
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

/** 隱藏 input tag type=number 瀏覽器預設 style */
input[type='number'] {
  appearance: textfield; /* For Firefox */
  -moz-appearance: textfield; /* For older versions of Firefox */
}
</style>
