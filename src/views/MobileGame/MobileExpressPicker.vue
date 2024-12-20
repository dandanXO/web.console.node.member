<script setup lang="ts">
import { ref, onMounted } from 'vue'

import { QuickSelectionType, ZodiacType } from '@/types'
import { useExpressPicker } from '@/composables'

const open = defineModel({ default: false })

const {
  getNumbersByTens,
  getNumbersByOnes,
  getNumbersByZodiac,
  getNumbersByQuickType,
  quickSelect,
} = useExpressPicker()

const pickerRef = ref<HTMLElement | null>(null)

const height = ref()

const tensCount = computed(() => {
  return currentPlayId.value === 'TAIHAO' ? 10 : 5
})

const onesCount = 10

const zodiacList = Object.keys(ZodiacType)

const quickSelectionList = Object.keys(QuickSelectionType)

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
  pickerRef.value.style.display = 'block'
  height.value = pickerRef.value?.offsetHeight + 'px'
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
      <div class="flex items-center gap-2 px-1.5 py-1">
        <div class="flex min-w-11 items-center justify-center">頭數</div>

        <div class="grid flex-1 grid-cols-5 gap-2">
          <div
            class="flex h-9 items-center justify-center rounded-lg bg-bw-200 active:bg-main-700 active:text-white"
            @click="handleAddTensDigitQuickSelection(n - 1)"
            v-for="n in tensCount"
            :key="n"
          >
            {{ n - 1 }}
          </div>
        </div>
      </div>

      <div class="flex items-center gap-2 px-1.5 py-1">
        <div class="flex min-w-11 items-center justify-center">尾數</div>

        <div class="grid flex-1 grid-cols-5 gap-2">
          <div
            class="flex h-9 items-center justify-center rounded-lg bg-bw-200 active:bg-main-700 active:text-white"
            @click="handleAddOnesDigitQuickSelection(n - 1)"
            v-for="n in onesCount"
            :key="n"
          >
            {{ n - 1 }}
          </div>
        </div>
      </div>

      <div class="flex items-center gap-2 px-1.5 py-1">
        <div class="flex min-w-11 items-center justify-center">生肖</div>

        <div class="grid flex-1 grid-cols-6 gap-2">
          <div
            class="flex h-9 items-center justify-center rounded-lg bg-bw-200 active:bg-main-700 active:text-white"
            @click="handleAddZodiacSelection(item)"
            v-for="item in zodiacList"
            :key="item"
          >
            {{ $t(`zodiac.${item}`) }}
          </div>
        </div>
      </div>

      <div class="flex items-center gap-2 px-1.5 py-1">
        <div class="flex min-w-11 items-center justify-center">快速</div>

        <div class="grid flex-1 grid-cols-4 gap-2">
          <div
            class="flex h-9 items-center justify-center rounded-lg bg-bw-200"
            :class="getQuickSelectClasses(item as QuickSelectionType)"
            @click="handleAddQuickSelection(item)"
            v-for="item in quickSelectionList"
            :key="item"
          >
            {{ $t(`mobileExpressPicker.${item}`) }}
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: max-height 0.3s ease-out;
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
