<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

import type { Order, Slip } from '@/types'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'

interface Props {
  order: Order
}

const props = defineProps<Props>()

const { t } = useI18n()

const MIN_SLIPS_COUNT = 5
const visibleSlips = computed(() =>
  showMoreButton.value ? props.order.slips.slice(0, MIN_SLIPS_COUNT) : props.order.slips,
)
const showAll = ref(false)
const showMoreButton = computed(() => props.order.slips.length > MIN_SLIPS_COUNT && !showAll.value)

const showAllSlips = () => {
  showAll.value = true
}

const parseSlipData = (slip: Slip) => {
  if (!slip.data) {
    return undefined
  }
  return JSON.parse(slip.data as string)
}

const getSlipBallText = (order: Order) => {
  const playId = props.order.slips[0].play_id
  const slipData = parseSlipData(order.slips[0])
  switch (playId) {
    case 'QIUSE':
      return t(`qiuse.${slipData.data.symbol}`)
    default:
      return parseSlipData(order.slips[0]).data.number
  }
}
</script>

<template>
  <div class="flex flex-col">
    <div
      v-for="slip in visibleSlips"
      :key="slip.id"
      class="inline-grid grid-cols-[repeat(4,min-content)] gap-[3px]"
    >
      <span class="min-w-[20px] text-[15px] font-[500] text-wave-blue">
        {{ getSlipBallText(order) }}
      </span>
      <span class="">@</span>
      <span class="text-[15px] font-[500] text-wave-red">{{
        slip.reward_rate && toFixedWithoutTrailingZero(slip.reward_rate, 2)
      }}</span>
      <span class="text-[14px] font-[500] text-txt-base"> ${{ slip.amount }} </span>
    </div>
    <button
      v-if="showMoreButton"
      @click="showAllSlips"
      class="more-icon mt-[5px] h-[14px] w-[28px] bg-white"
    ></button>
    <div class="mt-[15px] text-[13px] font-[700] text-wave-blue">
      {{ $t('gameOrders.total') }} {{ order.slips.length }} {{ $t('gameOrders.bets') }}
    </div>
  </div>
</template>

<style lang="scss" scoped>
.more-icon {
  background-image: url('@/assets/images/more-icon.svg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  &:hover {
    background-image: url('@/assets/images/more-icon-hover.svg');
  }
}
</style>
