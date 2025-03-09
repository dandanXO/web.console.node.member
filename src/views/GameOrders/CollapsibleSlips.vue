<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

import type { Order, Slip, OrderDataType } from '@/types'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'

interface Props {
  order: Order<OrderDataType>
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

const getSlipBallText = (slip: Slip) => {
  const playId = props.order.slips[0].play_id
  const slipData = slip.data?.data
  switch (playId) {
    case 'QIUSE':
      return t(`qiuse.${slipData?.symbol}`)
    case 'QUANCHE_SHUANGMIAN':
    case 'TEMA_SHUANGMIAN':
    case 'ZHENGMA_SHUANGMIAN':
      return t(`shuangmian.${slipData?.symbol}`)
    default:
      return slipData?.number
  }
}
</script>

<template>
  <div class="flex flex-col">
    <div v-for="slip in visibleSlips" :key="slip.id" class="flex items-center gap-[3px]">
      <span class="min-w-[20px] text-[15px] font-[500] text-wave-blue">
        {{ getSlipBallText(slip) }}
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
