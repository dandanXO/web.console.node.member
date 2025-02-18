<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'

import { useGameStore } from '@/stores'
import { QuickSelectionType, ZodiacType } from '@/types'
import { useExpressPicker } from '@/composables'

const open = defineModel({ default: false })

const gameStore = useGameStore()

const {
  getNumbersByLine,
  getNumbersByTens,
  getNumbersByOnes,
  getNumbersByZodiac,
  getNumbersByQuickType,
  quickSelect,
} = useExpressPicker()

const pickerRef = ref<HTMLElement | null>(null)

const height = ref()

const tensCount = computed(() => {
  return gameStore.currentPlayId === 'TAIHAO' ? 10 : 5
})

const onesCount = 10

const linesCount = 10

const zodiacList = Object.keys(ZodiacType) as ZodiacType[]

const quickSelectionList = Object.keys(QuickSelectionType) as QuickSelectionType[]

const getQuickSelectClasses = (selectType: QuickSelectionType) => {
  if (selectType === QuickSelectionType.red) {
    return 'text-wave-red active:bg-wave-red active:text-white'
  } else if (selectType === QuickSelectionType.blue) {
    return 'text-wave-blue active:bg-wave-blue active:text-white'
  } else if (selectType === QuickSelectionType.green) {
    return 'text-wave-green active:bg-wave-green active:text-white'
  } else {
    return 'active:bg-main-700 active:text-white'
  }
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

onMounted(() => {
  if (!pickerRef.value) return
  pickerRef.value.style.display = 'block'
  const realHeight = pickerRef.value.offsetHeight
  const defaultHeight = 360 // ISSUE: 有些 picker 一開始抓不到高度，如天碰
  height.value = (realHeight || defaultHeight) + 'px'
  pickerRef.value.style.display = 'none'
})
</script>

<template>
  <Transition name="slide-down">
    <div
      v-show="open"
      ref="pickerRef"
      class="bg-[#E6E6E6] font-noto-sans-tc text-sm font-medium text-txt-card-base"
    >
      <div
        v-show="gameStore.currentPlayId === 'TAIHAO'"
        class="flex items-center gap-2 px-1.5 py-1"
      >
        <div class="flex min-w-11 items-center justify-center">
          {{ $t('mobileExpressPicker.lines') }}
        </div>

        <div class="grid flex-1 grid-cols-5 gap-2">
          <div
            v-for="n in linesCount"
            :key="n"
            class="flex h-9 items-center justify-center rounded-lg bg-bw-200 active:bg-main-700 active:text-white"
            @click="handleAddLineNumberQuickSelection(n - 1)"
          >
            {{ n - 1 }}
          </div>
        </div>
      </div>
      <div class="flex items-center gap-2 px-1.5 py-1">
        <div class="flex min-w-11 items-center justify-center">
          {{ $t('mobileExpressPicker.tensDigit') }}
        </div>

        <div class="grid flex-1 grid-cols-5 gap-2">
          <div
            v-for="n in tensCount"
            :key="n"
            class="flex h-9 items-center justify-center rounded-lg bg-bw-200 active:bg-main-700 active:text-white"
            @click="handleAddTensDigitQuickSelection(n - 1)"
          >
            {{ n - 1 }}
          </div>
        </div>
      </div>

      <div class="flex items-center gap-2 px-1.5 py-1">
        <div class="flex min-w-11 items-center justify-center">
          {{ $t('mobileExpressPicker.onesDigit') }}
        </div>

        <div class="grid flex-1 grid-cols-5 gap-2">
          <div
            v-for="n in onesCount"
            :key="n"
            class="flex h-9 items-center justify-center rounded-lg bg-bw-200 active:bg-main-700 active:text-white"
            @click="handleAddOnesDigitQuickSelection(n - 1)"
          >
            {{ n - 1 }}
          </div>
        </div>
      </div>

      <template v-if="gameStore.currentPlayId !== 'TAIHAO'">
        <div class="flex items-center gap-2 px-1.5 py-1">
          <div class="flex min-w-11 items-center justify-center">
            {{ $t('mobileExpressPicker.zodiac') }}
          </div>

          <div class="grid flex-1 grid-cols-6 gap-2">
            <div
              v-for="item in zodiacList"
              :key="item"
              class="flex h-9 items-center justify-center rounded-lg bg-bw-200 active:bg-main-700 active:text-white"
              @click="handleAddZodiacSelection(item)"
            >
              {{ $t(`zodiac.${item}`) }}
            </div>
          </div>
        </div>

        <div class="flex items-center gap-2 px-1.5 py-1">
          <div class="flex min-w-11 items-center justify-center">
            {{ $t('mobileExpressPicker.express') }}
          </div>

          <div class="grid flex-1 grid-cols-4 gap-2">
            <div
              v-for="item in quickSelectionList"
              :key="item"
              class="flex h-9 items-center justify-center rounded-lg bg-bw-200"
              :class="getQuickSelectClasses(item as QuickSelectionType)"
              @click="handleAddQuickSelection(item)"
            >
              {{ $t(`mobileExpressPicker.${item}`) }}
            </div>
          </div>
        </div>
      </template>
    </div>
  </Transition>
</template>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: max-height 0.2s ease-out;
}

.slide-down-enter-to,
.slide-down-leave-from {
  overflow: hidden;
  max-height: v-bind(height);
}

.slide-down-enter-from,
.slide-down-leave-to {
  overflow: hidden;
  max-height: 0;
}
</style>
