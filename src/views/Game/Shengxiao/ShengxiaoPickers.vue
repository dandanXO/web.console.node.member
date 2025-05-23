<script setup lang="ts">
import { ref } from 'vue'

import { useGameStore, useAppStore } from '@/stores'
import type { ZodiacType } from '@/types/enums'
import ShengxiaoPicker from './ShengxiaoPicker.vue'

const gameStore = useGameStore()
const appStore = useAppStore()

const selectedZodiacs = ref<ZodiacType[]>([])

const handleClick = (zodiac: ZodiacType) => {
  selectedZodiacs.value = selectedZodiacs.value.includes(zodiac)
    ? selectedZodiacs.value.filter((z) => z !== zodiac)
    : [...selectedZodiacs.value, zodiac]
}
</script>

<template>
  <div class="min-h-[564px] min-w-[1140px] bg-white p-[20px]">
    <div class="grid grid-cols-3 gap-[15px]">
      <ShengxiaoPicker
        v-for="zodiacKey in gameStore.currentXiaosOrder"
        :key="zodiacKey"
        :zodiac-sets="appStore.orderedXiaosSets[zodiacKey as ZodiacType]"
        :zodiac="zodiacKey as ZodiacType"
        :selected="selectedZodiacs.includes(zodiacKey as ZodiacType)"
        :disabled="false"
        @click="() => handleClick(zodiacKey as ZodiacType)"
      />
    </div>
  </div>
</template>
