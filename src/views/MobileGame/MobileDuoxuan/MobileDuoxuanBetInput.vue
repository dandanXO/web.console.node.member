<script setup lang="ts">
import { computed } from 'vue'

import { useDuoxuanPlayStore, useGameStore } from '@/stores'
import type { DuoxuanBuzhongPlayType } from '@/types'

const props = defineProps<{ betType: DuoxuanBuzhongPlayType; focused: boolean }>()

defineEmits(['input-focus', 'input-click'])

const selfPlayStore = useDuoxuanPlayStore()
const gameStore = useGameStore()

const betUnits = computed(() => {
  const v = gameStore.duoxuanAmountBetsMap.get(props.betType)
  return v !== 0 ? v : undefined
})

const isDisabled = computed(() => !selfPlayStore.duoxuanBetCount)
</script>

<template>
  <div class="flex h-9 items-center gap-[5px] p-[5px] font-arial text-[15px]">
    <div class="flex items-center gap-[3px] p-[5px] font-arial">
      {{ $t(`duoxuanPlay.${betType}`) }}
      <span class="font-bold text-wave-blue">{{ selfPlayStore.duoxuanBetCount }}</span>
      碰
    </div>

    <div class="flex-1"></div>

    <div class="flex min-w-[160px] items-center gap-[5px] px-[3px]">
      <span class="text-txt-card-tit">{{ $t('xingpengBetDashboard.amountPerPeng') }}</span>
      <input
        readonly
        type="number"
        placeholder="0"
        class="input input-sm w-[85px] flex-1 rounded-[3px] border-bw-200 px-2.5 py-2 font-arial text-sm text-txt-base placeholder:text-txt-base/70 focus:border-bw-200 focus:outline-none disabled:border-none disabled:bg-bw-300"
        :class="{
          'font-bold': !!betUnits,
          '!border-wave-blue': focused,
          'pointer-events-none': isDisabled,
        }"
        :value="betUnits"
        @focus="$emit('input-focus')"
        @click="$emit('input-click')"
      />
    </div>
  </div>
</template>
