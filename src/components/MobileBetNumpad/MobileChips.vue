<script setup lang="ts">
import chip1Path from '@/assets/images/chip-1.svg'
import chip10Path from '@/assets/images/chip-10.svg'
import chip100Path from '@/assets/images/chip-100.svg'
import chip500Path from '@/assets/images/chip-500.svg'
import chip1000Path from '@/assets/images/chip-1000.svg'

defineEmits<{ (e: 'chip:click', chip: number): void }>()

const CHIP_IMAGE_MAP = {
  1: chip1Path,
  10: chip10Path,
  100: chip100Path,
  500: chip500Path,
  1000: chip1000Path,
}
</script>

<template>
  <div class="flex h-11 items-center gap-2">
    <div
      v-for="(chipSvg, chipValue) in CHIP_IMAGE_MAP"
      :key="chipValue"
      class="h-[30px] w-[50px] cursor-pointer"
      @click="$emit('chip:click', chipValue)"
    >
      <img :src="chipSvg" :alt="chipSvg" class="h-full w-full" />
    </div>
  </div>
</template>
