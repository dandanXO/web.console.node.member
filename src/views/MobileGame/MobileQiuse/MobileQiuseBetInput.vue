<script setup lang="ts">
import { computed } from 'vue'
import BigNumber from 'bignumber.js'

import { QiuseTypes } from '@/types'
import { useAuthStore, useBetStore, useQiusePlayStore } from '@/stores'
import { qiuseBetTypeToSymbolMap } from '@/utils/constants'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'

const props = defineProps<{
  fullBetType: string
  focused: boolean
  color: string
  betType: QiuseTypes
}>()

defineEmits(['input-focus', 'input-click'])

const selfPlayStore = useQiusePlayStore()
const authStore = useAuthStore()
const betStore = useBetStore()

const getRateObject = (symbol: string) => {
  const rateObject =
    selfPlayStore.ballIndex === 0
      ? authStore.isOddsMode
        ? selfPlayStore.getSpecialRewardRateObject(symbol)
        : selfPlayStore.getSpecialRetainRateObject(symbol)
      : authStore.isOddsMode
        ? selfPlayStore.getGeneralRewardRateObject(selfPlayStore.ballIndex, symbol)
        : selfPlayStore.getGeneralRetainRateObject(selfPlayStore.ballIndex, symbol)

  if (!rateObject) return ''

  const { base, change0, change1 } = rateObject
  return toFixedWithoutTrailingZero(new BigNumber(base).plus(change0).plus(change1).toString(), 2)
}

const betUnits = computed(() => {
  const v = betStore.danmaBetsMap.get(props.fullBetType)
  return v !== 0 ? v : undefined
})
</script>

<template>
  <div class="flex h-9 items-center justify-between gap-[5px] p-[5px]">
    <div class="flex flex-1 items-center gap-[3px] p-[5px] font-arial text-base">
      <span :class="`min-w-[45px] text-[15px] font-bold text-wave-${color}`">
        {{ $t(`qiuse.${props.color}`)
        }}{{ betType === QiuseTypes.single ? '' : $t(`qiuse.${betType}`) }}
      </span>

      <span class="text-txt-card-base">@</span>

      <span :class="`text-wave-${color} w-[30px]`">
        {{ getRateObject(props.color.toUpperCase()[0] + qiuseBetTypeToSymbolMap[props.betType]) }}
      </span>
    </div>

    <input
      readonly
      type="number"
      placeholder="0"
      class="input input-sm ml-[5px] min-w-0 min-w-[220px] rounded-[3px] border-bw-200 px-2.5 py-2 font-arial text-sm text-txt-base placeholder:text-txt-base/70 focus:border-bw-200 focus:outline-none disabled:border-none disabled:bg-bw-300"
      :class="{ 'font-bold': !!betUnits, '!border-wave-blue': focused }"
      :value="betUnits"
      @focus="$emit('input-focus')"
      @click="$emit('input-click')"
    />
  </div>
</template>
