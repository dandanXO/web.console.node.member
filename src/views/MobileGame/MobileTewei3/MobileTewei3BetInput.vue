<script setup lang="ts">
import { computed } from 'vue'

import { useBetStore, useTewei3PlayStore } from '@/stores'
import { useNumberRateObject } from '@/composables'
import { padLeadingZero } from '@/utils/numbers'

const props = defineProps<{ number: number; focused: boolean }>()

defineEmits(['input-focus', 'input-click'])

const betStore = useBetStore()
const selfPlayStore = useTewei3PlayStore()

const paddedNumber = computed(() => padLeadingZero(props.number, 3))

const { rate } = useNumberRateObject({
  rewardRateObj: computed(() => selfPlayStore.playStepMap[paddedNumber.value]?.reward_rate),
  retainRateObj: computed(() => selfPlayStore.playStepMap[paddedNumber.value]?.retain_rate),
})

const betUnits = computed(() => {
  const v = betStore.danmaBetsMap.get(props.number.toString())
  return v !== 0 ? v : undefined
})
</script>

<template>
  <div class="flex h-9 items-center justify-between gap-[5px] p-[5px]">
    <div class="flex flex-1 items-center gap-[3px] p-[5px] font-arial text-base">
      <span class="font-bold text-wave-blue">
        {{ padLeadingZero(number, 3) }}
      </span>

      <span class="text-txt-card-base">@</span>

      <span class="text-wave-red">
        <!-- TODO: 等待 ws 整合 -->
        {{ rate || '2.19' }}
      </span>
    </div>

    <input
      readonly
      type="number"
      placeholder="0"
      class="input input-sm min-w-0 min-w-[220px] rounded-[3px] border-bw-200 px-2.5 py-2 font-arial text-sm text-txt-base placeholder:text-txt-base/70 focus:border-bw-200 focus:outline-none disabled:border-none disabled:bg-bw-300"
      :class="{ 'font-bold': !!betUnits, '!border-wave-blue': focused }"
      :value="betUnits"
      @focus="$emit('input-focus')"
      @click="$emit('input-click')"
    />
  </div>
</template>
