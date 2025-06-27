<script setup lang="ts">
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'

import { useAuthStore, useGameStore, usePlayStore } from '@/stores'
import { QuickSelectionType, SumSelectionType, ZodiacType } from '@/types'
import { useExpressPicker } from '@/composables'
import { preventNonNumberKeyDown } from '@/utils/keyboard'

interface FeatureFlags {
  quickInput: boolean
  lineSelect: boolean
  tensSelect: boolean
  onesSelect: boolean
  onesSelectHr: boolean
  zodiacSelect: boolean
  zodiacSelectHr: boolean
  quickSelect: boolean
  quickSelectHr: boolean
  sumSelect: boolean
  /** 可以加注金額/車數 */
  addBets: boolean
}

const props = defineProps<{
  featureFlagsOverride?: Partial<FeatureFlags>
}>()

const emit = defineEmits<{
  (e: 'enterKeyDown', key: string | undefined, units: number | undefined): void
  (e: 'addUnits', units: number): void
  (e: 'quickSelect', numbers: number[]): void
}>()

const quickSelectionList = Object.keys(QuickSelectionType)
const sumSelectionList = Object.keys(SumSelectionType)
const gameStore = useGameStore()
const playStore = usePlayStore()
const authStore = useAuthStore()

const { minBetUnits, maxBetUnits, currentGameNumbersCount } = storeToRefs(gameStore)

const {
  getNumbersByLine,
  getNumbersByTens,
  getNumbersByOnes,
  getNumbersByZodiac,
  getNumbersByQuickType,
  getNumbersBySumType,
} = useExpressPicker()

const expressEnterNumber = ref()
const expressEnterUnits = ref()
const expressAddUnits = ref()

const featureFlags = computed<FeatureFlags>(() => ({
  quickInput: !authStore.isOddsMode,
  lineSelect: false,
  tensSelect: true,
  onesSelect: true,
  onesSelectHr: true,
  zodiacSelect: true,
  zodiacSelectHr: true,
  quickSelect: true,
  quickSelectHr: !authStore.isOddsMode,
  sumSelect: !authStore.isOddsMode,
  addBets: true,
  ...props.featureFlagsOverride,
}))

const tensCount = computed(() => {
  return playStore.currentMainPlayId === 'TAIHAO'
    ? 10
    : Math.ceil(gameStore.currentGameNumbersCount / 10)
})

// FIXME: Validation function passed from props
const validateEnterNumber = (num: number) => {
  const min = playStore.currentMainPlayId === 'TAIHAO' ? 0 : 1
  const max = playStore.currentMainPlayId === 'TAIHAO' ? 99 : currentGameNumbersCount.value
  return num >= min && num <= max
}

const handleEnterKeydown = () => {
  if (
    expressEnterNumber.value &&
    validateEnterNumber(parseInt(expressEnterNumber.value)) &&
    expressEnterUnits.value
  ) {
    emit('enterKeyDown', expressEnterNumber.value, expressEnterUnits.value)
  }
}

const handleAddUnitsButtonClick = () => {
  if (!expressAddUnits.value) return

  emit('addUnits', expressAddUnits.value)
  expressAddUnits.value = 0
}

const getQuickSelectClasses = (selectType: QuickSelectionType) => {
  if (selectType === QuickSelectionType.red) {
    return 'text-wave-red hover:bg-wave-red'
  } else if (selectType === QuickSelectionType.blue) {
    return 'text-wave-blue hover:bg-wave-blue'
  } else if (selectType === QuickSelectionType.green) {
    return 'text-wave-green hover:bg-wave-green'
  } else {
    return 'text-txt-card-base hover:bg-main-700'
  }
}

const quickSelect = (numbers: number[]) => {
  emit('quickSelect', numbers)
}

const handleAddLineNumberQuickSelection = (digit: number) => {
  const arr = getNumbersByLine(digit)
  quickSelect(arr)
}

const handleAddTensDigitQuickSelection = (digit: number) => {
  const arr = getNumbersByTens(digit)
  quickSelect(arr)
}

const handleAddOnesDigitQuickSelection = (digit: number) => {
  const arr = getNumbersByOnes(digit)
  quickSelect(arr)
}

const handleAddZodiacSelection = (zodiac: ZodiacType) => {
  const arr = getNumbersByZodiac(zodiac)
  quickSelect(arr)
}

const handleAddQuickSelection = (type: QuickSelectionType) => {
  const arr = getNumbersByQuickType(type)
  quickSelect(arr)
}

const handleAddSumSelection = (type: SumSelectionType) => {
  const arr = getNumbersBySumType(type)
  quickSelect(arr)
}
</script>
<template>
  <div
    class="flex min-w-[200px] flex-col rounded-bl-[20px] bg-[#494949] px-[10px] py-[8px] text-white"
  >
    <!-- 快速輸入 -->
    <div v-show="featureFlags.quickInput" class="flex flex-col gap-2">
      <div class="flex justify-between">
        <div class="text-[13px] font-[700]">
          {{
            playStore.currentMainPlayId === 'TAIHAO'
              ? $t('expressPicker.quickSelection')
              : $t('expressPicker.fullUnit')
          }}
        </div>
        <div class="font-noto-sans-tc text-[12px] text-white">
          {{ $t('expressPicker.confirmWithEnter') }}
        </div>
      </div>

      <div class="flex items-center justify-between">
        <div class="text-[13px]">{{ $t('expressPicker.number') }}A</div>
        <label
          class="input input-xs w-[52px] rounded-[3px] bg-[#D7D7D7] py-[2px] text-center text-[12px] font-[500] text-txt-card-base focus-within:border-wave-blue focus-within:outline-none focus:bg-white focus:text-txt-card-base"
          :class="`${expressEnterNumber ? 'border-wave-blue bg-white to-white text-txt-card-base' : 'bg-bw-200 text-txt-card-base'}`"
          style="display: flex; align-items: center"
        >
          <input
            v-model="expressEnterNumber"
            type="number"
            class="w-full flex-1 border-none bg-transparent text-center text-[12px] font-[500] text-txt-card-base outline-none placeholder:text-txt-card-base"
            placeholder="0"
            @keydown="preventNonNumberKeyDown"
            @keypress.enter="handleEnterKeydown"
            min="1"
            :max="currentGameNumbersCount"
            step="1"
            style="background: transparent"
          />
          <img
            v-show="expressEnterNumber"
            class="mr-[-6px] h-[14px] w-[14px] cursor-pointer rounded-full bg-bw-200 p-[2px]"
            src="@/assets/images/modal-close-icon.svg"
            alt="close button"
            @click="expressEnterNumber = ''"
          />
        </label>

        <div class="text-[13px]">
          {{
            playStore.currentMainPlayId === 'TAIHAO'
              ? $t('expressPicker.amount')
              : $t('expressPicker.units')
          }}
        </div>
        <label
          class="input input-xs w-[52px] rounded-[3px] bg-[#D7D7D7] py-[2px] text-center text-[12px] font-[500] text-txt-card-base focus-within:border-wave-blue focus-within:outline-none focus:bg-white focus:text-txt-card-base"
          :class="`${expressEnterUnits ? 'border-wave-blue bg-white to-white text-txt-card-base' : 'bg-bw-200 text-txt-card-base'}`"
          style="display: flex; align-items: center"
        >
          <input
            v-model="expressEnterUnits"
            type="number"
            class="w-full flex-1 border-none bg-transparent text-center text-[12px] font-[500] text-txt-card-base outline-none placeholder:text-txt-card-base"
            placeholder="0"
            @keydown="preventNonNumberKeyDown"
            @keydown.enter="handleEnterKeydown"
            :min="minBetUnits"
            :max="maxBetUnits"
            :step="minBetUnits"
            style="background: transparent"
          />
          <img
            v-show="expressEnterUnits"
            class="mr-[-6px] h-[14px] w-[14px] cursor-pointer rounded-full bg-bw-200 p-[2px]"
            src="@/assets/images/modal-close-icon.svg"
            alt="close button"
            @click="expressEnterUnits = ''"
          />
        </label>
      </div>
    </div>

    <hr v-show="featureFlags.quickInput" class="my-2 border-txt-base" />

    <!-- 線數 -->
    <div v-show="featureFlags.lineSelect">
      <div class="text-[13px] font-[700]">{{ $t('expressPicker.lineNumber') }}</div>

      <div class="my-2 grid grid-cols-5 justify-items-center gap-2">
        <div
          v-for="item in 10"
          :key="item"
          class="flex h-[30px] w-[30px] cursor-pointer select-none items-center justify-center rounded-full bg-[#D7D7D7] text-[14px] font-[500] text-txt-card-base hover:bg-main-700 hover:text-white"
          @click="handleAddLineNumberQuickSelection(item)"
        >
          {{ item }}
        </div>
      </div>
    </div>

    <hr v-show="featureFlags.lineSelect" class="my-2 border-txt-base" />

    <!-- 十位數 -->
    <div v-show="featureFlags.tensSelect">
      <div class="text-[13px] font-[700]">{{ $t('expressPicker.tensDigit') }}</div>

      <div class="my-2 grid grid-cols-5 justify-items-center gap-2">
        <div
          v-for="item in tensCount"
          :key="item"
          class="flex h-[30px] w-[30px] cursor-pointer select-none items-center justify-center rounded-full bg-[#D7D7D7] text-[14px] font-[500] text-txt-card-base hover:bg-main-700 hover:text-white"
          @click="handleAddTensDigitQuickSelection(item - 1)"
        >
          {{ item - 1 }}
        </div>
      </div>
    </div>

    <hr v-show="featureFlags.tensSelect" class="my-2 border-txt-base" />

    <!-- 個位數 -->
    <div v-show="featureFlags.onesSelect">
      <div class="text-[13px] font-[700]">{{ $t('expressPicker.onesDigit') }}</div>

      <div class="my-2 grid grid-cols-5 justify-items-center gap-2">
        <div
          v-for="item in 10"
          :key="item"
          class="flex h-[30px] w-[30px] cursor-pointer select-none items-center justify-center rounded-full bg-[#D7D7D7] text-[14px] font-[500] text-txt-card-base hover:bg-main-700 hover:text-white"
          @click="handleAddOnesDigitQuickSelection(item - 1)"
        >
          {{ item - 1 }}
        </div>
      </div>
    </div>

    <hr v-show="featureFlags.onesSelectHr" class="my-2 border-txt-base" />

    <!-- 生肖 -->
    <div v-show="featureFlags.zodiacSelect">
      <div class="text-[13px] font-[700]">{{ $t('expressPicker.zodiac') }}</div>

      <div class="my-2 grid grid-cols-4 content-between justify-items-center gap-2">
        <div
          v-for="item in gameStore.currentXiaosOrder"
          :key="item"
          class="flex h-[30px] w-[30px] cursor-pointer select-none items-center justify-center rounded-full bg-[#D7D7D7] text-[14px] font-[500] text-txt-card-base hover:bg-main-700 hover:text-white"
          @click="handleAddZodiacSelection(item as ZodiacType)"
        >
          {{ $t(`zodiac.${item}`) }}
        </div>
      </div>
    </div>

    <hr v-show="featureFlags.zodiacSelectHr" class="my-2 border-txt-base" />

    <!-- 快速選號 -->
    <div v-show="featureFlags.quickSelect">
      <div class="text-[13px] font-[700]">{{ $t('expressPicker.quickSelection') }}</div>

      <div class="my-2 grid grid-cols-4 content-between justify-items-center gap-2">
        <div
          v-for="item in quickSelectionList"
          :key="item"
          class="flex h-[30px] w-[30px] cursor-pointer select-none items-center justify-center rounded-full bg-[#D7D7D7] text-[14px] font-[500] hover:text-white"
          :class="getQuickSelectClasses(item as QuickSelectionType)"
          @click="handleAddQuickSelection(item as QuickSelectionType)"
        >
          {{ $t(`expressPicker.${item}`) }}
        </div>
      </div>
    </div>

    <hr v-show="featureFlags.quickSelectHr" class="my-2 border-txt-base" />

    <!-- 十位與個位相加 -->
    <div v-show="featureFlags.sumSelect">
      <div class="text-[13px] font-[700]">{{ $t('expressPicker.sumDigits') }}</div>

      <div class="my-2 grid grid-cols-2 justify-items-center gap-2">
        <div
          v-for="item in sumSelectionList"
          :key="item"
          class="flex h-[30px] w-fit cursor-pointer select-none items-center justify-center rounded-full bg-[#D7D7D7] p-5 text-[14px] font-[500] text-txt-card-base hover:bg-main-700 hover:text-white"
          @click="handleAddSumSelection(item as SumSelectionType)"
        >
          {{ $t(`expressPicker.${item}`) }}
        </div>
      </div>
    </div>

    <hr v-if="featureFlags.addBets" class="my-2 mt-auto border-txt-base" />

    <!-- 加注按鈕 -->
    <div v-if="featureFlags.addBets" class="flex flex-col gap-3">
      <div class="flex items-center justify-between">
        <div class="text-[13px] font-[700] text-white">
          {{ authStore.isOddsMode ? $t('expressPicker.addAmount') : $t('expressPicker.addUnits') }}
        </div>
        <div class="text-[12px] font-[400] text-white opacity-80">
          {{ $t('expressPicker.addUnitsHint') }}
        </div>
      </div>

      <div class="flex items-center justify-between gap-3 text-nowrap">
        <div class="text-[13px] font-[400]">{{ $t('expressPicker.accumulate') }}</div>

        <label
          class="input input-xs min-w-[125px] flex-1 rounded-[3px] py-[2px] text-center text-[12px] font-[500] text-[#66666670] focus-within:outline-none focus:placeholder:text-transparent"
          :class="`${expressAddUnits ? 'border-wave-blue bg-white text-txt-card-base' : 'bg-bw-200 text-txt-card-base'}`"
          style="display: flex; align-items: center"
        >
          <input
            v-model="expressAddUnits"
            type="number"
            class="flex-1 border-none bg-transparent text-center text-[12px] font-[500] outline-none placeholder:text-txt-card-base"
            placeholder="0"
            @keydown="preventNonNumberKeyDown"
            :min="minBetUnits"
            :max="maxBetUnits"
            :step="minBetUnits"
            style="background: transparent"
          />
          <img
            v-show="expressAddUnits"
            class="mr-[-6px] h-[14px] w-[14px] cursor-pointer rounded-full bg-bw-200 p-[2px]"
            src="@/assets/images/modal-close-icon.svg"
            alt="close button"
            @click="expressAddUnits = ''"
          />
        </label>
        <div class="text-[13px] font-[400]">
          {{ authStore.isOddsMode ? $t('expressPicker.yuan') : $t('expressPicker.unit') }}
        </div>
      </div>

      <button
        class="btn btn-primary h-fit min-h-fit w-full rounded-[100px] px-[12px] py-[4px] text-[13px] font-[700] text-white"
        @click="handleAddUnitsButtonClick"
      >
        {{ authStore.isOddsMode ? $t('expressPicker.addAmount') : $t('expressPicker.addUnits') }}
      </button>
    </div>
  </div>
</template>
<style scoped lang="scss"></style>
