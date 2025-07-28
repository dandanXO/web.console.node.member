<script setup lang="ts">
import { ref, toRef, computed } from 'vue'

import { useDuoxuanBetResult } from '@/composables'
import { BetResultOrderStatus, type DuoxuanBetReqMsg, type DuoxuanBetRspData } from '@/types'
import { MobileModal } from '@/components/MobileModal'
import { getErrorMessageKey } from '@/utils/error'

const props = defineProps<{ betReqMsg?: DuoxuanBetReqMsg; showConfirmLoading?: boolean }>()

defineEmits<{ (e: 'cancel'): void; (e: 'confirm'): void }>()

const open = ref(false)

const { rspOrders, totalAmount, resultOrders, isAbleToBet } = useDuoxuanBetResult(
  toRef(() => props.betReqMsg),
)

const totalCount = computed(() => {
  return resultOrders.value.reduce((total, order) => total + (order.totalCount ?? 0), 0)
})

const showModal = () => {
  // 先依照星碰玩法排序
  rspOrders.value = []
  open.value = true
}

// 將後端回傳的 RSP 加進彈窗內容
const addRspData = (rspData: DuoxuanBetRspData) => {
  rspOrders.value.push(...rspData.msg.orders)
}

const close = () => {
  open.value = false
}

defineExpose({ showModal, addRspData, close })
</script>

<template>
  <MobileModal
    ref="modal"
    confirm-locale-key="confirmToBet"
    :show-confirm="isAbleToBet"
    :show-confirm-loading="showConfirmLoading"
    v-model="open"
    @cancel="$emit('cancel')"
    @confirm="$emit('confirm')"
    @after-close="$emit('cancel')"
  >
    <template #title>
      <slot name="title" />
    </template>

    <template #subtitle>
      <slot name="subtitle" />
    </template>

    <div class="flex flex-col bg-white p-5">
      <div
        class="flex items-center px-[5px] text-[15px] font-medium text-bw-800"
        v-for="(order, orderIdx) in resultOrders"
        :key="orderIdx"
      >
        <div v-if="order.status === BetResultOrderStatus.error">
          <span class="text-txt-card-base">
            {{ $t(`errorCode.${getErrorMessageKey(order.errorCode)}`) }}
          </span>
        </div>

        <div v-else class="flex flex-col gap-1">
          <div v-for="(slip, idx) in order.slips" :key="idx">
            <span class="font-arial font-bold leading-[18px] text-wave-blue">
              {{ slip.set.join(',') }}
            </span>
            <span class="mx-[5px] text-txt-card-base"> @ </span>

            <template v-if="order.status === BetResultOrderStatus.success">
              <span class="mr-[20px] font-normal text-wave-red">
                {{ Number.parseFloat(slip.reward_rate ?? '0').toFixed(2) }}
              </span>
              <span class="font-bold text-txt-card-base"> ${{ order.amountPerPeng }} </span>
            </template>

            <template v-else>
              <span>[</span>
              <span class="mx-1 text-txt-attention">
                {{ $t(`shuangmianDashboard.waitingForResponse`) }}......
              </span>
              <span>]</span>
            </template>
          </div>
        </div>
      </div>
    </div>

    <div class="flex min-h-8 items-center bg-[#494949] p-1.5 font-arial text-sm">
      <div class="flex items-center gap-1">
        <span class="font-bold text-white">{{ $t('mobileModal.slipCount') }}</span>
        <span class="font-bold text-[#888]">|</span>
        <span class="font-bold text-[#83B4FF]">{{ totalCount }}</span>
      </div>

      <div class="flex-1"></div>

      <div class="flex items-center gap-1">
        <span class="font-bold text-white">{{ $t('mobileModal.betAmount') }}</span>
        <span class="font-bold text-[#888]">|</span>
        <span class="font-bold text-main-400">{{ totalAmount.isNaN() ? '-' : totalAmount }}</span>
      </div>
    </div>
  </MobileModal>
</template>
