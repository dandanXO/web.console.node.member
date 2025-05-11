<script setup lang="ts">
import { ref, toRef } from 'vue'

import { useDuoxuanPlayStore } from '@/stores'
import { useDuoxuanBetResult } from '@/composables'
import { BetResultOrderStatus, type DuoxuanBetReqMsg, type DuoxuanBetRspData } from '@/types'
import { MobileModal } from '@/components/MobileModal'

const props = defineProps<{ betReqMsg?: DuoxuanBetReqMsg; showConfirmLoading?: boolean }>()

defineEmits<{ (e: 'cancel'): void; (e: 'confirm'): void }>()

const open = ref(false)

const selfPlayStore = useDuoxuanPlayStore()

const { reqOrders, rspOrders, set, totalAmount, resultOrders, isAbleToBet } = useDuoxuanBetResult(
  toRef(() => props.betReqMsg),
)

// 開啟彈窗
// 因為星碰下注是一次送多個 Order，所以能預先知道總共要收到幾個RSP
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

    <div class="min-h-0 flex-1 overflow-y-auto bg-white p-5">
      <div class="mb-2">
        <div class="flex flex-wrap text-lg font-bold text-wave-blue">
          <span v-for="(num, numIndex) in set" :key="num" class="mr-1">
            <span>{{ num }}</span>
            <span v-if="numIndex < set.length - 1">,</span>
          </span>
        </div>
      </div>

      <div class="flex flex-col gap-px">
        <div
          class="text-[14px] font-medium text-bw-800"
          v-for="(order, orderIdx) in resultOrders"
          :key="orderIdx"
        >
          <span class="mr-2 font-bold">
            {{ $t(`duoxuanPlay.${selfPlayStore.currentDuoxuanId}`) }}
          </span>

          <template v-if="order.status === BetResultOrderStatus.success">
            <span>(每碰</span>
            <span class="px-0.5 font-bold text-txt-attention">{{ order.amountPerPeng }}</span>
            <span>元 x</span>
            <span class="px-0.5 font-bold text-wave-blue">{{ order.totalCount }}</span>
            <span>碰)=</span>
            <span class="px-0.5 font-bold text-txt-attention">${{ order.totalAmount }}</span>
          </template>

          <template v-else-if="order.status === BetResultOrderStatus.error">
            <span class="text-txt-card-base">
              {{ $t(`errorCode.${order.errorCode}`) }}
            </span>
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

    <div class="flex min-h-8 items-center bg-[#494949] p-1.5 font-arial text-sm">
      <div class="flex items-center gap-1">
        <span class="font-bold text-white">{{ $t('mobileModal.slipCount') }}</span>
        <span class="font-bold text-[#888]">|</span>
        <span class="font-bold text-[#83B4FF]">{{ reqOrders.length }}</span>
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
