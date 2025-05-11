<script setup lang="ts">
import { computed } from 'vue'

import { useGameStore, useTiandipengPlayStore } from '@/stores'
import { padLeadingZero } from '@/utils/numbers'

const props = defineProps<{ index: number; title?: string }>()

const selfPlayStore = useTiandipengPlayStore()
const gameStore = useGameStore()

const selectedNumbers = computed(() => gameStore.getPillarNumbers(props.index))

const pillarContentClass = computed(() => {
  const isCurrentPillar = gameStore.currentPillarIndex === props.index
  const hasEmptyPrevPillar = gameStore.hasEmptyPillarInRange(props.index)
  const isHoverable = !isCurrentPillar && !hasEmptyPrevPillar

  return {
    'bg-bw-100': !isCurrentPillar,
    'cursor-pointer bg-txt-attention-light': isCurrentPillar,
    'cursor-pointer hover:bg-txt-attention-lightest': isHoverable,
  }
})

const ballClass = computed(() => {
  return {
    'min-h-[26px] min-w-[26px]': selfPlayStore.isTianLianpengLike,
    'min-h-[32px] min-w-[32px]': !selfPlayStore.isTianLianpengLike,
  }
})

const clearNumbers = () => {
  gameStore.clearPillarNumbers(props.index)
}
</script>

<template>
  <div class="flex flex-col gap-px">
    <div
      class="flex min-h-7 items-center justify-center bg-bw-200 font-roboto text-sm font-bold text-txt-card-base"
    >
      {{ title ?? index + 1 }}
    </div>

    <div
      class="scrollbar flex flex-1 flex-col items-center gap-[5px] overflow-y-auto py-[3px]"
      :class="pillarContentClass"
    >
      <div
        class="flex items-center justify-center rounded-full bg-bw-600 font-[Montserrat] text-[15px] font-bold text-white"
        :class="ballClass"
        v-for="number in selectedNumbers"
        :key="number"
      >
        {{ padLeadingZero(number, 2) }}
      </div>
    </div>

    <div class="flex min-h-9 items-center justify-between bg-bw-200 px-[5px]">
      <div
        class="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-bw-100 font-roboto text-xs font-bold text-wave-blue"
      >
        {{ selectedNumbers.length }}
      </div>

      <div
        class="flex h-[18px] w-[18px] cursor-pointer items-center justify-center rounded-full bg-bw-300 font-roboto text-xs font-bold"
        @click="clearNumbers"
      >
        <img src="@/assets/images/pillar-clear-icon.svg" alt="clear" />
      </div>
    </div>
  </div>
</template>
