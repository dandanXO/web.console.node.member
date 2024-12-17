<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'

import { QuickSelectionType, ZodiacType } from '@/types'
import { useGameStore } from '@/stores'
import { qiuseSets, zodiacSets } from '@/utils/constants'
import { preventNonNumberKeyDown } from '@/utils/keyboard'
import { getDigitsSum } from '@/utils/numbers'

withDefaults(
  defineProps<{
    /** 可以加注金額/車數 */
    showAddBetsFeature?: boolean
  }>(),
  {
    showAddBetsFeature: true,
  },
)

const { t } = useI18n()

const quickSelectionList = Object.keys(QuickSelectionType)
const zodiacList = Object.keys(ZodiacType)
const sumSelectionList = [
  t('expressPicker.sumOdd'),
  t('expressPicker.sumEven'),
  t('expressPicker.sumBig'),
  t('expressPicker.sumSmall'),
]

const gameStore = useGameStore()

const {
  updateNumberPickerBet,
  incrementSelectedNumbersBetUnits,
  hasSelectedNumbers,
  isSameSelectedNumbers,
  clearSelectedNumbers,
  addSelectedNumbers,
  isSamePillarNumbers,
  addPillarNumbers,
  clearPillarNumbers,
} = gameStore

const {
  numberPickerBetsMap,
  minBetUnits,
  maxBetUnits,
  isOddsGame,
  currentGameNumbersCount,
  currentPlayId,
  isZhupengLike,
} = storeToRefs(gameStore)

const expressEnterNumber = ref()
const expressEnterUnits = ref()
const expressAddUnits = ref()

const featureFlags = computed(() => ({
  quickInput: !isOddsGame.value || currentPlayId.value === 'TAIHAO',
  lineSelect: currentPlayId.value === 'TAIHAO',
  tensSelect: true,
  onesSelect: true,
  onesSelectHr: currentPlayId.value !== 'TAIHAO',
  zodiacSelect: currentPlayId.value !== 'TAIHAO',
  quickSelect: currentPlayId.value !== 'TAIHAO',
  quickSelectHr: !isOddsGame.value && currentPlayId.value !== 'TAIHAO',
  sumSelect: !isOddsGame.value && currentPlayId.value !== 'TAIHAO',
}))

const tensCount = computed(() => {
  return currentPlayId.value === 'TAIHAO' ? 10 : 5
})

const validateEnterNumber = (num: number) => {
  const min = currentPlayId.value === 'TAIHAO' ? 0 : 1
  const max = currentPlayId.value === 'TAIHAO' ? 99 : currentGameNumbersCount.value
  return num >= min && num <= max
}

const handleEnterKeydown = () => {
  if (
    expressEnterNumber.value &&
    validateEnterNumber(parseInt(expressEnterNumber.value)) &&
    expressEnterUnits.value
  ) {
    const prevUnits = numberPickerBetsMap.value.get(expressEnterNumber.value) || 0

    if (currentPlayId.value === 'TAIHAO') addSelectedNumbers([expressEnterNumber.value])

    updateNumberPickerBet({
      number: expressEnterNumber.value,
      units: Number(prevUnits) + Number(expressEnterUnits.value),
    })
  }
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

const zhupengLikeQuickSelect = (arr: number[]) => {
  if (isSamePillarNumbers(arr)) {
    clearPillarNumbers()
  } else {
    clearPillarNumbers()
    addPillarNumbers(arr)
  }
}

const taihaoQuickSelect = (arr: number[]) => {
  if (hasSelectedNumbers(arr)) {
    clearSelectedNumbers(arr)
  } else {
    addSelectedNumbers(arr)
  }
}

const commonQuickSelect = (arr: number[]) => {
  if (isSameSelectedNumbers(arr)) {
    clearSelectedNumbers()
  } else {
    clearSelectedNumbers()
    addSelectedNumbers(arr)
  }
}

const quickSelect = (arr: number[]) => {
  if (currentPlayId.value === 'XINGPENG' && isZhupengLike.value) {
    zhupengLikeQuickSelect(arr)
  } else if (currentPlayId.value === 'TAIHAO') {
    taihaoQuickSelect(arr)
  } else {
    commonQuickSelect(arr)
  }
}

const handleAddLineNumberQuickSelection = (digit: number) => {
  // digit = 0 => arr = [00, 11, 22, ..., 77, 88, 99]
  // digit = 1 => arr = [01, 12, 23, ..., 78, 89, 90]
  // digit = 2 => arr = [02, 13, 24, ..., 79, 80, 91]
  // ...
  // digit = 9 => arr = [09, 10, 21, ..., 76, 87, 98]
  // 按規律得知：從 digit 開始疊加 11*n，遇到尾數 9 則進位乙次，再繼續疊加 11*n

  const arr = []

  for (let num = digit; num <= 99; num += 11) {
    arr.push(num)
    if (num % 10 === 9) {
      num += 1
      num <= 99 && arr.push(num)
    }
  }

  quickSelect(arr)
}

const handleAddTensDigitQuickSelection = (digit: number) => {
  const arr: number[] = []
  const numbersCount = currentPlayId.value === 'TAIHAO' ? 99 : currentGameNumbersCount.value
  const initNumber = currentPlayId.value === 'TAIHAO' ? 0 : 1

  for (let num = digit === 0 ? initNumber : digit * 10; num < digit * 10 + 10; num++) {
    if (num <= numbersCount) {
      arr.push(num)
    }
  }

  quickSelect(arr)
}

const handleAddOnesDigitQuickSelection = (digit: number) => {
  const arr = []
  const numbersCount = currentPlayId.value === 'TAIHAO' ? 99 : currentGameNumbersCount.value
  const initNumber = currentPlayId.value === 'TAIHAO' ? 0 : 10
  let num = digit === 0 ? initNumber : digit

  while (num <= numbersCount) {
    arr.push(num)
    num += 10
  }

  quickSelect(arr)
}

const handleAddZodiacSelection = (zodiac: ZodiacType) => {
  const arr = []
  const zodiacArr = [...zodiacSets[zodiac]].filter((num) => num <= currentGameNumbersCount.value)
  arr.push(...zodiacArr)

  quickSelect(arr)
}

const handleAddQuickSelection = (selectType: QuickSelectionType) => {
  const arr = []

  switch (selectType) {
    case QuickSelectionType.red:
    case QuickSelectionType.blue:
    case QuickSelectionType.green: {
      const colorArr = [...qiuseSets[selectType]].filter(
        (num) => num <= currentGameNumbersCount.value,
      )
      arr.push(...colorArr)
      break
    }
    case QuickSelectionType.all: {
      for (let num = 1; num <= currentGameNumbersCount.value; num++) {
        arr.push(num)
      }
      break
    }
    case QuickSelectionType.odd: {
      for (let num = 1; num <= Math.ceil(currentGameNumbersCount.value / 2); num++) {
        arr.push(num * 2 - 1)
      }
      break
    }
    case QuickSelectionType.even: {
      for (let num = 1; num <= Math.floor(currentGameNumbersCount.value / 2); num++) {
        arr.push(num * 2)
      }
      break
    }
    case QuickSelectionType.big: {
      for (
        let num = Math.ceil(currentGameNumbersCount.value / 2);
        num <= currentGameNumbersCount.value;
        num++
      ) {
        arr.push(num)
      }
      break
    }
    case QuickSelectionType.small: {
      for (let num = 1; num <= Math.floor(currentGameNumbersCount.value / 2); num++) {
        arr.push(num)
      }
      break
    }
  }

  quickSelect(arr)
}

const handleAddSumDigitsQuickSelection = (name: string) => {
  const arr = []

  switch (name) {
    case t('expressPicker.sumOdd'): {
      for (let num = 1; num <= currentGameNumbersCount.value; num++) {
        if (getDigitsSum(num) % 2 !== 0) {
          arr.push(num)
        }
      }
      break
    }
    case t('expressPicker.sumEven'): {
      for (let num = 1; num <= currentGameNumbersCount.value; num++) {
        if (getDigitsSum(num) % 2 === 0) {
          arr.push(num)
        }
      }
      break
    }
    case t('expressPicker.sumBig'): {
      for (let num = 1; num <= currentGameNumbersCount.value; num++) {
        if (getDigitsSum(num) > 6) {
          arr.push(num)
        }
      }
      break
    }
    case t('expressPicker.sumSmall'): {
      for (let num = 1; num <= currentGameNumbersCount.value; num++) {
        if (getDigitsSum(num) < 7) {
          arr.push(num)
        }
      }
      break
    }
  }

  quickSelect(arr)
}

const handleAddUnitsButtonClick = () => {
  if (!expressAddUnits.value) return

  // TODO: Format validation for expressAddUnits.value (should be positive integer) (SL-126)
  incrementSelectedNumbersBetUnits(expressAddUnits.value)
  expressAddUnits.value = 0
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
            currentPlayId === 'TAIHAO'
              ? $t('expressPicker.quickSelection')
              : $t('expressPicker.fullUnit')
          }}
        </div>
        <div class="font-noto-sans-tc text-[12px] text-white">
          {{ $t('expressPicker.confirmWithEnter') }}
        </div>
      </div>

      <div class="flex items-center justify-between">
        <div class="text-[13px]">{{ $t('expressPicker.number') }}</div>
        <input
          class="input input-xs w-[52px] rounded-[3px] bg-[#D7D7D7] py-[2px] text-center text-[12px] font-[500] text-txt-card-base focus:border-none focus:outline-none focus:placeholder:text-transparent"
          v-model="expressEnterNumber"
          type="number"
          placeholder="0"
          @keydown="preventNonNumberKeyDown"
          @keypress.enter="handleEnterKeydown"
          min="1"
          :max="currentGameNumbersCount"
          step="1"
        />

        <div class="text-[13px]">
          {{ currentPlayId === 'TAIHAO' ? $t('expressPicker.amount') : $t('expressPicker.units') }}
        </div>
        <input
          class="input input-xs w-[52px] rounded-[3px] bg-[#D7D7D7] py-[2px] text-center text-[12px] font-[500] text-txt-card-base focus:border-none focus:outline-none focus:placeholder:text-transparent"
          v-model="expressEnterUnits"
          placeholder="0"
          @keydown="preventNonNumberKeyDown"
          @keydown.enter="handleEnterKeydown"
          :min="minBetUnits"
          :max="maxBetUnits"
          :step="minBetUnits"
        />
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
          @click="handleAddLineNumberQuickSelection(item - 1)"
        >
          {{ item - 1 }}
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
          v-for="item in zodiacList"
          :key="item"
          class="flex h-[30px] w-[30px] cursor-pointer select-none items-center justify-center rounded-full bg-[#D7D7D7] text-[14px] font-[500] text-txt-card-base hover:bg-main-700 hover:text-white"
          @click="handleAddZodiacSelection(item as ZodiacType)"
        >
          {{ $t(`zodiac.${item}`) }}
        </div>
      </div>
    </div>

    <hr v-show="featureFlags.zodiacSelect" class="my-2 border-txt-base" />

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
          @click="handleAddSumDigitsQuickSelection(item)"
        >
          {{ item }}
        </div>
      </div>
    </div>

    <hr v-if="showAddBetsFeature" class="my-2 mt-auto border-txt-base" />

    <!-- 加注按鈕 -->
    <div v-if="showAddBetsFeature" class="flex flex-col gap-3">
      <div class="flex items-center justify-between">
        <div class="text-[13px] font-[700] text-white">
          {{ isOddsGame ? $t('expressPicker.addAmount') : $t('expressPicker.addUnits') }}
        </div>
        <div class="text-[12px] font-[400] text-white opacity-80">
          {{ $t('expressPicker.addUnitsHint') }}
        </div>
      </div>

      <div class="flex items-center justify-between gap-3 text-nowrap">
        <div class="text-[13px] font-[400]">{{ $t('expressPicker.accumulate') }}</div>
        <input
          class="input input-xs min-w-[125px] flex-1 rounded-[3px] bg-[#D7D7D7] py-[2px] text-center text-[12px] font-[500] text-[#66666670] focus:border-none focus:outline-none focus:placeholder:text-transparent"
          v-model="expressAddUnits"
          type="number"
          placeholder="0"
          @keydown="preventNonNumberKeyDown"
          :min="minBetUnits"
          :max="maxBetUnits"
          :step="minBetUnits"
        />
        <div class="text-[13px] font-[400]">
          {{ isOddsGame ? $t('expressPicker.yuan') : $t('expressPicker.unit') }}
        </div>
      </div>

      <button
        class="btn btn-primary h-fit min-h-fit w-full rounded-[100px] px-[12px] py-[4px] text-[13px] font-[700] text-white"
        @click="handleAddUnitsButtonClick"
      >
        {{ isOddsGame ? $t('expressPicker.addAmount') : $t('expressPicker.addUnits') }}
      </button>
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
