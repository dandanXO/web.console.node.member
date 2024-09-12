<script setup lang="ts">
import { padLeadingZero } from '@/utils/numbers'

export interface ColorCategory {
  all: Set<number>
  bigSmall: {
    big: Set<number>
    small: Set<number>
  }
  oddEven: {
    odd: Set<number>
    even: Set<number>
  }
  multiple: {
    bigOdd: Set<number>
    bigEven: Set<number>
    smallOdd: Set<number>
    smallEven: Set<number>
  }
}

interface Props {
  colorCategories: Record<string, ColorCategory>
  betType: string
}

const props = defineProps<Props>()
</script>

<template>
  <div v-for="(color, colorKey) in colorCategories" :key="colorKey">
    <template
      v-for="(bigSmallCategory, bigSmallCategoryKey) in color[props.betType as keyof ColorCategory]"
      :key="bigSmallCategoryKey"
    >
      <h2 class="mb-2 font-bold" :class="`text-wave-${colorKey}`">
        {{ $t(`ballColor.${colorKey}`) }}{{ $t(`ballColor.${bigSmallCategoryKey}`) }}
      </h2>
      <div class="mb-8 grid grid-cols-8 gap-2">
        <div
          v-for="ball in bigSmallCategory"
          :class="`bg-wave-${colorKey}`"
          :key="ball"
          class="flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold text-white"
        >
          {{ padLeadingZero(ball, 2) }}
        </div>
      </div>
    </template>
  </div>
</template>
