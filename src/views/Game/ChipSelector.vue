<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import chip1Path from '@/assets/images/chip-1.svg'
import chip10Path from '@/assets/images/chip-10.svg'
import chip100Path from '@/assets/images/chip-100.svg'
import chip500Path from '@/assets/images/chip-500.svg'
import chip1000Path from '@/assets/images/chip-1000.svg'
// import chipCustomPath from '@/assets/images/chip-custom.svg'

interface Props {
  chips: number[]
  inputRef: HTMLInputElement | undefined
  onChipClick: (chip: number) => void
}

const props = defineProps<Props>()

const CHIP_IMAGE_MAP: Record<number, string> = {
  1: chip1Path,
  10: chip10Path,
  100: chip100Path,
  500: chip500Path,
  1000: chip1000Path,
}

const selectorRef = ref<HTMLElement>()

const showing = ref(false)

const open = () => {
  showing.value = true
}

const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as Node
  const isInputClicked = props.inputRef === target || props.inputRef?.contains(target)
  const isDropdownClicked =
    selectorRef.value instanceof HTMLElement && selectorRef.value.contains(target)

  if (!isInputClicked && !isDropdownClicked) {
    showing.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

defineExpose({ open })
</script>

<template>
  <div
    v-show="showing"
    tabindex="0"
    ref="selectorRef"
    class="container dropdown-content fixed z-[1] mb-[5px] flex min-h-[47px] w-fit gap-[8px] rounded-[8px] px-[10px] py-[8px]"
  >
    <div
      v-for="chip in chips"
      :key="chip"
      class="group flex h-[30px] w-[50px] cursor-pointer flex-col items-center"
      @click="onChipClick(chip)"
    >
      <img
        :src="CHIP_IMAGE_MAP[chip]"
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
