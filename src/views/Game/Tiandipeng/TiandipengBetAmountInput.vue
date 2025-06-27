<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAuthStore, useBetStore } from '@/stores'
import type { TiandipengBetCountType } from '@/types'
import { preventNonNumberKeyDown } from '@/utils/keyboard'
import ChipSelector from '../ChipSelector.vue'

const props = defineProps<{ play: TiandipengBetCountType }>()

const authStore = useAuthStore()
const betStore = useBetStore()

const inputRef = ref<HTMLInputElement>()
const isChipSelectorVisible = ref(false)

const CHIP_AMOUNTS = [1, 10, 100, 500, 1000]

const betAmount = computed(() => {
  const amount = betStore.tiandipengBetsMap.get(props.play)
  return amount !== 0 ? amount : undefined
})

const isDisabled = computed(() => !betStore.activeTiandipengBetCounts[props.play])

const handleInput = (e: Event) => {
  const amount = +(e.target as HTMLInputElement).value
  betStore.updateTiandipengBetsMap({ play: props.play, amount })
}

const handleInputFocus = () => {
  isChipSelectorVisible.value = true
}

const handleChipClick = (chip: number) => {
  betStore.incrementTiandipengBetsMap({
    play: props.play,
    incrementAmount: chip,
  })
}

const handleClearInput = () => {
  betStore.updateTiandipengBetsMap({ play: props.play, amount: 0 })
}
</script>

<template>
  <div class="relative">
    <label
      class="input flex h-6 w-[68px] items-center gap-[3px] rounded-[3px] pr-3 focus-within:border-wave-blue focus-within:outline-none focus:bg-white focus:text-txt-card-base disabled:bg-bw-300"
      :class="{
        'pointer-events-none': isDisabled,
        'border-none bg-bw-200 text-txt-card-base': !betAmount,
        'border-wave-blue bg-white text-txt-card-base': betAmount,
      }"
    >
      <input
        ref="inputRef"
        type="number"
        class="w-full flex-1 border-none text-end text-[12px] outline-none placeholder:text-txt-card-base"
        :value="betAmount"
        :placeholder="authStore.isOddsMode ? '0' : '0.00'"
        @input="handleInput"
        @keydown="preventNonNumberKeyDown"
        @focus="handleInputFocus"
      />
      <img
        v-show="betAmount"
        class="mr-[-8px] h-[14px] w-[14px] cursor-pointer rounded-full bg-bw-200 p-[2px]"
        src="@/assets/images/modal-close-icon.svg"
        alt="close button"
        @click="handleClearInput"
      />
    </label>
    <ChipSelector
      class="absolute -top-1 right-0 -translate-y-full"
      :chips="CHIP_AMOUNTS"
      :inputRef="inputRef"
      :onChipClick="handleChipClick"
      v-model:isVisible="isChipSelectorVisible"
    />
  </div>
</template>
<style scoped lang="scss"></style>
