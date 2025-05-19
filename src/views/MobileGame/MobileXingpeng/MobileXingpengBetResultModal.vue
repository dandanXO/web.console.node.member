<script setup lang="ts">
import { ref, toRef } from 'vue'

import { getErrorMessageKey } from '@/utils/error'
import { useXingpengBetResult } from '@/composables'
import { ZHUPENG_PILLAR_COUNT } from '@/utils/constants'
import { useBetStore, useXingpengPlayStore } from '@/stores'
import { BetResultOrderStatus, type XingpengBetReqMsg, type XingpengBetRspData } from '@/types'

import { MobileModal } from '@/components/MobileModal'
import MobileXingpengPillarNumberList from './MobileXingpengPillarNumberList.vue'

const props = defineProps<{ betReqMsg?: XingpengBetReqMsg; showConfirmLoading?: boolean }>()

defineEmits<{ (e: 'cancel'): void; (e: 'confirm'): void }>()

const betStore = useBetStore()
const selfPlayStore = useXingpengPlayStore()

const open = ref(false)

const { rspOrders, sets, resultOrders, isAbleToBet } = useXingpengBetResult(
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
const addRspData = (rspData: XingpengBetRspData) => {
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

    <div class="min-h-0 flex-1 overflow-y-auto bg-white">
      <div class="mb-2">
        <template v-if="selfPlayStore.isLianpeng">
          <div class="flex flex-wrap items-center justify-center bg-[#383838] p-1">
            <div
              v-for="(number, index) in sets[0]"
              :key="number"
              class="font-arial text-[16px] font-bold text-[#FFEC87]"
            >
              <span>{{ number }}</span>
              <span v-if="index < sets[0].length - 1" class="mr-1">, </span>
            </div>
          </div>
        </template>

        <div v-if="selfPlayStore.isZhupeng" class="bg-[#383838] p-2">
          <MobileXingpengPillarNumberList
            v-for="n in ZHUPENG_PILLAR_COUNT"
            :key="n"
            :index="n - 1"
            :numbers="sets[n - 1]?.map(Number)"
          />
        </div>
        <div v-else-if="selfPlayStore.isShuangxingLianzhupeng" class="bg-[#383838] p-2">
          <MobileXingpengPillarNumberList
            :index="0"
            :title="$t('xingpengPillarPicker.lian2xing')"
            :numbers="sets[0]?.map(Number)"
          />
          <MobileXingpengPillarNumberList
            :index="1"
            :title="$t('xingpengPillarPicker.zhu3xing')"
            :numbers="sets[1]?.map(Number)"
          />
        </div>
        <div v-else-if="selfPlayStore.isShuanglianpeng" class="bg-[#383838] p-2">
          <MobileXingpengPillarNumberList
            :index="0"
            :title="$t('xingpengPillarPicker.lian2xing')"
            :numbers="sets[0]?.map(Number)"
          />
          <MobileXingpengPillarNumberList
            :index="1"
            :title="$t('xingpengPillarPicker.lian2xing')"
            :numbers="sets[1]?.map(Number)"
          />
        </div>
      </div>

      <div class="flex flex-col gap-px p-5">
        <div
          class="p-1 text-[14px] font-medium text-bw-800"
          v-for="order in resultOrders"
          :key="order.playId"
        >
          <span class="mr-2 font-bold text-wave-blue">
            {{ $t(`xingpengBetCountType.${order.playId.split('_')[0]}`) }}
          </span>

          <template v-if="order.status === BetResultOrderStatus.success">
            <span>({{ $t('xingpengBetDashboard.perPeng') }}</span>
            <span class="px-0.5 font-bold text-txt-attention">{{ order.amountPerPeng }}</span>
            <span>{{ $t('xingpengBetDashboard.yuan') }} x</span>
            <span class="px-0.5 font-bold text-wave-blue">{{ order.totalCount }}</span>
            <span>{{ $t('xingpengBetDashboard.peng') }})</span>
            <span>=</span>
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
