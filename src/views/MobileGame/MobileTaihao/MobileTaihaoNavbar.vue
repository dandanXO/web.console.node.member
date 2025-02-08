<script setup lang="ts">
import { ref } from 'vue'
import { useExpressPicker } from '@/composables'

const selectedLines = defineModel<number[]>('selectedLines', { required: true })
const selectedTens = defineModel<number[]>('selectedTens', { required: true })
const selectedOnes = defineModel<number[]>('selectedOnes', { required: true })

const { getNumbersByLine, getNumbersByTens, getNumbersByOnes, quickSelect } = useExpressPicker()

const selectedTab = ref('numbers')

const tabs = ['numbers', 'express']

const handleAddLineNumberQuickSelection = (digit: number) => {
  const originalDigit = digit + 1

  if (selectedLines.value?.includes(originalDigit)) {
    selectedLines.value = selectedLines.value?.filter((line) => line !== originalDigit)
  } else {
    selectedLines.value = [...selectedLines.value, originalDigit]
  }

  const arr = getNumbersByLine(digit)
  quickSelect(arr)
}

const handleAddTensDigitQuickSelection = (digit: number) => {
  const originalDigit = digit + 1

  if (selectedTens.value?.includes(originalDigit)) {
    selectedTens.value = selectedTens.value?.filter((line) => line !== originalDigit)
  } else {
    selectedTens.value = [...selectedTens.value, originalDigit]
  }

  const arr = getNumbersByTens(digit)
  quickSelect(arr)
}

const handleAddOnesDigitQuickSelection = (digit: number) => {
  const originalDigit = digit + 1

  if (selectedOnes.value?.includes(originalDigit)) {
    selectedOnes.value = selectedOnes.value?.filter((line) => line !== originalDigit)
  } else {
    selectedOnes.value = [...selectedOnes.value, originalDigit]
  }

  const arr = getNumbersByOnes(digit)
  quickSelect(arr)
}

const handleTabClick = (tab: string) => {
  if (tab === 'express' && selectedTab.value === 'express') {
    // 如果點擊 express 且已經是 express 則切換回 numbers
    selectedTab.value = 'numbers'
  } else {
    selectedTab.value = tab
  }
}
</script>

<template>
  <div role="tablist" class="tabs flex bg-[#494949] px-0 py-0">
    <a
      v-for="tab in tabs"
      :key="tab"
      :class="{ 'bg-gradient-to-b from-[#E89900] to-[#E89900] !text-white': selectedTab === tab }"
      @click="handleTabClick(tab)"
      role="tab"
      class="tab h-[29px] w-1/2 px-0 font-noto-sans-tc text-[15px] font-medium text-bw-200"
    >
      <span>{{ $t(`taihao.${tab}`) }}</span>
      <span v-if="tab === 'express'" class="flex h-[18px] w-[18px] items-center justify-center">
        <img class="ml-[3px] h-[14px] w-[14px]" src="@/assets/images/expand-icon.svg" />
      </span>
    </a>
  </div>

  <div v-show="selectedTab === 'express'" class="bg-[#E6E6E6] p-[6px]">
    <!-- 線數 -->
    <div class="flex items-start pb-[8px]">
      <div class="w-[52px] pl-[8px] pt-2 font-noto-sans-tc text-[14px] text-txt-card-base">
        {{ $t('taihao.lines') }}
      </div>
      <div class="grid flex-1 grid-cols-5 gap-[8px]">
        <button
          v-for="n in 10"
          :key="n"
          :class="[
            selectedLines?.includes(n) ? 'bg-main-700 text-white' : 'bg-bw-200 text-txt-card-base',
          ]"
          @click="handleAddLineNumberQuickSelection(n - 1)"
          class="h-9 w-14 rounded-md border-none text-center font-noto-sans-tc text-[14px] font-[500]"
        >
          {{ n - 1 }}
        </button>
      </div>
    </div>

    <!-- 頭數 -->
    <div class="flex items-start pb-[8px]">
      <div class="w-[52px] pl-[8px] pt-2 font-noto-sans-tc text-[14px] text-txt-card-base">
        {{ $t('taihao.tens') }}
      </div>
      <div class="grid flex-1 grid-cols-5 gap-[8px]">
        <button
          v-for="n in 10"
          :key="n"
          :class="[
            selectedTens?.includes(n) ? 'bg-main-700 text-white' : 'bg-bw-200 text-txt-card-base',
          ]"
          @click="handleAddTensDigitQuickSelection(n - 1)"
          class="h-9 w-14 rounded-md border-none text-center font-noto-sans-tc text-[14px] font-[500]"
        >
          {{ n - 1 }}
        </button>
      </div>
    </div>

    <!-- 尾數 -->
    <div class="flex items-start">
      <div class="w-[52px] pl-[8px] pt-2 font-noto-sans-tc text-[14px] text-txt-card-base">
        {{ $t('taihao.ones') }}
      </div>
      <div class="grid flex-1 grid-cols-5 gap-[8px]">
        <button
          v-for="n in 10"
          :key="n"
          class="h-9 w-14 rounded-md border-none text-center font-noto-sans-tc text-[14px] font-[500]"
          :class="[
            selectedOnes?.includes(n) ? 'bg-main-700 text-white' : 'bg-bw-200 text-txt-card-base',
          ]"
          @click="handleAddOnesDigitQuickSelection(n - 1)"
        >
          {{ n - 1 }}
        </button>
      </div>
    </div>
  </div>
</template>
