<script setup lang="ts">
import { computed } from 'vue'

import { useGameStore } from '@/stores'
import { padLeadingZero } from '@/utils/numbers'

const props = defineProps<{ pillarIndex: number }>()

const gameStore = useGameStore()

const selectedNumbers = computed(() => gameStore.getPillarNumbers(props.pillarIndex))
</script>

<template>
  <div class="flex h-[638px] min-w-[55px] cursor-pointer flex-col gap-px">
    <div
      class="flex min-h-7 items-center justify-center bg-bw-200 font-roboto font-bold text-txt-card-base"
    >
      {{ pillarIndex + 1 }}
    </div>

    <div
      class="scrollbar flex flex-1 flex-col items-center gap-[5px] overflow-y-auto py-[3px]"
      :class="{
        'bg-bw-100 hover:bg-txt-attention-lightest': gameStore.currentPillarIndex !== pillarIndex,
        'bg-txt-attention-light': gameStore.currentPillarIndex === pillarIndex,
      }"
    >
      <div
        class="flex min-h-[26px] min-w-[26px] items-center justify-center rounded-full bg-bw-600 font-[Montserrat] text-[15px] font-bold text-white"
        v-for="number in selectedNumbers"
        :key="number"
      >
        {{ padLeadingZero(number, 2) }}
      </div>
    </div>

    <div class="flex min-h-9 items-center justify-around bg-bw-200">
      <div
        class="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-bw-100 font-roboto text-xs font-bold text-wave-blue"
      >
        {{ selectedNumbers.length }}
      </div>

      <div
        class="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-bw-300 font-roboto text-xs font-bold"
        @click="gameStore.clearPillarNumbers(props.pillarIndex)"
      >
        <img src="@/assets/images/pillar-clear-icon.svg" alt="clear" />
      </div>
    </div>
  </div>
</template>
