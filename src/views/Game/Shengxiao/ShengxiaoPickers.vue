<script setup lang="ts">
import { ref } from 'vue'

import { zodiacSets } from '@/utils/constants'
import type { ZodiacType } from '@/types/enums'
import ShengxiaoPicker from './ShengxiaoPicker.vue'

const zodiacs = Object.keys(zodiacSets) as ZodiacType[]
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
        v-for="zodiacKey in zodiacs"
        :key="zodiacKey"
        :zodiac-sets="zodiacSets[zodiacKey]"
        :zodiac="zodiacKey"
        :selected="selectedZodiacs.includes(zodiacKey)"
        :disabled="false"
        @click="() => handleClick(zodiacKey)"
      />
    </div>
  </div>
</template>
