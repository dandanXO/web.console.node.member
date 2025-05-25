<script setup lang="ts">
import { ref, toRef } from 'vue'

import { getErrorMessageKey } from '@/utils/error'
import { MIN_TIAN_ZHU_PILLAR_COUNT } from '@/utils/constants'
import { useBetStore, useTiandipengPlayStore } from '@/stores'
import { BetResultOrderStatus, type XingpengBetReqMsg, type XingpengBetRspData } from '@/types'
import { useTiandipengBetResult } from '@/composables/useTiandipengBetResult'

import { MobileModal } from '@/components/MobileModal'
import MobileTiandipengPillarNumberList from './MobileTiandipengPillarNumberList.vue'

interface Props {
  betReqMsg?: XingpengBetReqMsg
  showConfirmLoading?: boolean
}

const props = defineProps<Props>()

defineEmits<{ (e: 'cancel'): void; (e: 'confirm'): void }>()

const betStore = useBetStore()
const selfPlayStore = useTiandipengPlayStore()

const open = ref(false)

const { rspOrders, resultOrders, sets, isAbleToBet } = useTiandipengBetResult(
  toRef(() => props.betReqMsg),
)

const showModal = () => {
  // 先依照星碰玩法排序
  rspOrders.value = []
  open.value = true
}

// 將後端回傳的 RSP 加進彈窗內容
const addRspData = (rspData: XingpengBetRspData) => {
  rspOrders.value.push(...rspData.msg.orders)
}

const close = () => {
  open.value = false
}

const resetRspOrders = () => {
  rspOrders.value = []
}

defineExpose({
  showModal,
  close,
  addRspData,
  resetRspOrders,
})
</script>

<template>
  <MobileModal
    ref="modal"
    confirm-locale-key="confirmToBet"
    v-model="open"
    :show-confirm="isAbleToBet"
    :show-confirm-loading="showConfirmLoading"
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

    <div class="min-h-0 flex-1 overflow-y-auto bg-white">
      <div v-if="selfPlayStore.isTianLianpeng" class="bg-[#383838] p-2">
        <MobileTiandipengPillarNumberList
          :index="0"
          :title="$t('tiandipengPillarPicker.tema')"
          :numbers="sets[0]?.map(Number)"
        />
        <MobileTiandipengPillarNumberList
          :index="1"
          :title="$t('tiandipengPillarPicker.zhengma')"
          :numbers="sets[1]?.map(Number)"
        />
      </div>

      <div v-else-if="selfPlayStore.isTianZhupeng" class="bg-[#383838] p-2">
        <MobileTiandipengPillarNumberList
          v-for="n in MIN_TIAN_ZHU_PILLAR_COUNT"
          :key="n"
          :index="n - 1"
          :title="
            n === 1
              ? $t('tiandipengPillarPicker.tema')
              : `${$t('tiandipengPillarPicker.zhu')}${n - 1}`
          "
          :numbers="sets[n - 1]?.map(Number)"
        />
      </div>

      <div class="flex flex-col gap-px p-5">
        <div
          class="p-1 text-[14px] font-medium text-bw-800"
          v-for="order in resultOrders"
          :key="order.playId"
        >
          <span class="mr-2 font-bold text-wave-blue">
            {{ $t(`tiandipengBetCountType.${order.playId.split('_')[0]}`) }}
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
              {{ $t(`errorCode.${getErrorMessageKey(order.errorCode)}`) }}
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
        <span class="font-bold text-[#83B4FF]">{{ betStore.testBetConfirmTotalSlips }}</span>
      </div>

      <div class="flex-1"></div>

      <div class="flex items-center gap-1">
        <span class="font-bold text-white">{{ $t('mobileModal.betAmount') }}</span>
        <span class="font-bold text-[#888]">|</span>
        <span class="font-bold text-main-400">{{ betStore.testBetConfirmTotalAmount }}</span>
      </div>
    </div>
  </MobileModal>
</template>
