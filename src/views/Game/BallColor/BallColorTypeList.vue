<script setup lang="ts">
interface ColorCategory {
  all: string[]
  bigSmall: {
    big: string[]
    small: string[]
  }
  oddEven: {
    odd: string[]
    even: string[]
  }
  multiple: {
    bigOdd: string[]
    bigEven: string[]
    smallOdd: string[]
    smallEven: string[]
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
        {{ $t(`ballColor.${colorKey}`) }} {{ $t(`ballColor.${bigSmallCategoryKey}`) }}
      </h2>
      <div class="mb-8 grid grid-cols-8 gap-2">
        <div
          v-for="ball in bigSmallCategory"
          :class="`bg-wave-${colorKey}`"
          :key="ball"
          class="flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold text-white"
        >
          {{ ball }}
        </div>
      </div>
    </template>
  </div>
</template>
