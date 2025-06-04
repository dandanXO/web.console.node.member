<script setup lang="ts">
import { computed } from 'vue'

import { useTiandipengPlayStore } from '@/stores'
import { padLeadingZero } from '@/utils/numbers'

const props = defineProps<{
  index: number
  title?: string
  vertical?: boolean
  clearable?: boolean
}>()
const selfPlayStore = useTiandipengPlayStore()

const selectedNumbers = computed(() => selfPlayStore.getPillarNumbers(props.index))
</script>

<template>
  <div
    class="flex min-h-[44px] items-center overflow-hidden rounded-lg border border-[#686868] bg-[#3F3F3F] shadow-[0_4px_4px_#00000040]"
    :class="{ 'flex-col': vertical, 'pr-2': !vertical }"
  >
    <div
      class="flex min-w-[34px] items-center justify-center self-stretch bg-[#242424] font-noto-sans-tc text-sm font-bold text-[#D1D1D1]"
      :class="{ 'h-[30px]': vertical }"
    >
      {{ title ?? index + 1 }}
    </div>

    <div
      v-if="selectedNumbers.length"
      class="flex flex-1 flex-wrap gap-y-3 p-3 font-arial text-[16px] font-bold leading-4 text-white"
      :class="{ 'content-start gap-x-2.5': vertical }"
    >
      <div
        :class="{ 'min-w-[18px] text-center': vertical }"
        v-for="(number, idx) in selectedNumbers"
        :key="number"
      >
        <span>{{ padLeadingZero(number, 2) }}</span>
        <span v-if="!vertical && idx < selectedNumbers.length - 1" class="mr-1">,</span>
      </div>
    </div>

    <div v-else class="flex flex-1 items-center justify-center">
      <img class="block h-4 w-4" src="@/assets/images/mobile/pillar-add-numbers.svg" alt="add" />
    </div>

    <img
      v-if="clearable"
      class="block h-6 w-6"
      src="@/assets/images/mobile/pillar-clear.svg"
      alt="clear"
      @click.stop="selfPlayStore.clearPillarNumbers(props.index)"
    />
  </div>
</template>
