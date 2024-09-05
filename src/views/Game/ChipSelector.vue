<script setup lang="ts">
import chip10Path from '@/assets/images/chip-10.svg'
import chip100Path from '@/assets/images/chip-100.svg'
import chip500Path from '@/assets/images/chip-500.svg'

interface Props {
  chips: number[]
  onChipClick: (chip: number) => void
}

defineProps<Props>()

const CHIP_IMAGE_MAP: Record<number, string> = {
  10: chip10Path,
  100: chip100Path,
  500: chip500Path,
}

const getChipImage = (chip: number) => CHIP_IMAGE_MAP[chip] || ''
</script>

<template>
  <div
    tabindex="0"
    class="container dropdown-content z-[1] mb-[5px] flex min-h-[47px] w-[186px] gap-[8px] rounded-[8px] px-[10px] py-[8px]"
  >
    <div
      v-for="chip in chips"
      :key="chip"
      class="group flex h-[30px] w-[50px] cursor-pointer flex-col items-center"
      @click="onChipClick(chip)"
    >
      <img
        :src="getChipImage(chip)"
        :alt="chip.toString()"
        class="h-full w-full group-hover:translate-y-[-4px] group-hover:drop-shadow-[0_4px_4px_rgba(0,0,0,0.15)] group-active:translate-y-0 group-active:drop-shadow-none"
      />
    </div>
  </div>
</template>

<style scoped>
.container {
  background: linear-gradient(0deg, #ececec 0%, #ececec 100%), #2e2e2e;
  box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.15);
}
</style>
