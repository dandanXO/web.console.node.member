<script setup lang="ts">
import { computed } from 'vue'

import { padLeadingZero } from '@/utils/numbers'
import { useDuoxuanPlayStore, useBetStore } from '@/stores'

const selfPlayStore = useDuoxuanPlayStore()
const betStore = useBetStore()

const betUnits = computed(() => {
  const v = betStore.duoxuanBetsMap.get(selfPlayStore.currentDuoxuanId)
  return v !== 0 ? v : undefined
})
</script>

<template>
  <div class="flex flex-col gap-2.5 p-2.5">
    <div
      v-for="(set, index) in selfPlayStore.displayingDuozuSets"
      :key="index"
      class="flex min-h-[54px] items-center font-arial"
    >
      <div class="flex flex-col items-start self-start pr-2.5">
        <div
          class="flex h-[20px] min-w-[44px] items-center justify-center rounded-full bg-[#727272] text-center text-[12px] font-bold text-white"
        >
          {{ $t(`duoxuanPlay.zu`, { count: index + 1 }) }}
        </div>
      </div>
      <div class="flex flex-col justify-center">
        <div class="font-bold text-wave-blue">
          {{ set.map((item) => padLeadingZero(item, 2)).join(', ') }}
        </div>
        <div class="flex items-center justify-start gap-[3px]">
          <div>@</div>
          <div>2.19</div>
        </div>
      </div>
      <div class="ml-auto flex items-center">
        <input
          readonly
          type="number"
          placeholder="0"
          class="input input-sm pointer-events-none w-[85px] flex-1 rounded-[3px] border-bw-200 px-2.5 py-2 font-arial text-sm text-txt-base placeholder:text-txt-base/70 focus:border-bw-200 focus:outline-none disabled:border-none disabled:bg-bw-300"
          :value="betUnits"
        />
      </div>
    </div>
  </div>
</template>
