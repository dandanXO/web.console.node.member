<script setup lang="ts">
import { ref, computed } from 'vue'

import { useBetStore, useGameStore } from '@/stores'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'
import { getErrorMessageKey } from '@/utils/error'
import { MobileModal } from '@/components/MobileModal'
import {
  BetResultOrderStatus,
  type TiandipengPlayId,
  type XingpengBetReqMsg,
  type XingpengBetRspData,
  type XingpengRspOrder,
  type TiandipengBetCountType,
} from '@/types'

interface Props {
  betReqMsg?: XingpengBetReqMsg
  showConfirmLoading?: boolean
}

const props = defineProps<Props>()

defineEmits<{ (e: 'cancel'): void; (e: 'confirm'): void }>()

const open = ref(false)
const rspOrders = ref<XingpengRspOrder[]>([])

const reqOrders = computed(() => props.betReqMsg?.data.orders ?? [])

const gameStore = useGameStore()
const betStore = useBetStore()

const showModal = () => {
  open.value = true
}

const close = () => {
  open.value = false
}

const addRspData = (rspData: XingpengBetRspData) => {
  rspOrders.value.push(...rspData.msg.orders)
}

const resetRspOrders = () => {
  console.log('resetRspOrders')
  rspOrders.value = []
}

const playInOrders: string[] = [
  'TIANDIPENG2_LIANPENG',
  'TIANDIPENG3_LIANPENG',
  'TIANDIPENG3_ZHUPENG',
] satisfies TiandipengPlayId[]

/** 按照預定順序排列下注玩法 */
const sortedPlayIds = computed(() => {
  console.log('reqOrders.value', reqOrders.value)
  return reqOrders.value
    .slice()
    .sort((a, b) => playInOrders.indexOf(a.play_id!) - playInOrders.indexOf(b.play_id!))
    .map((order) => order.play_id)
})

const resultOrders = computed(() => {
  console.log('rspOrders', rspOrders.value)
  const orders = sortedPlayIds.value.map((playId) => {
    // 每個星碰玩法應只有一個 order
    const order = rspOrders.value.find((order) => order.play_id === playId)
    if (!order)
      // 等待回應
      return {
        playId,
        status: BetResultOrderStatus.pending,
      }

    const isSuccess = order.slips[0] && order.slips.every((slip) => !slip.error)
    if (!isSuccess)
      // 錯誤 order
      return {
        playId,
        status: BetResultOrderStatus.error,
        errorCode: order.slips[0].error?.code,
      }

    // 成功 order
    return {
      playId,
      status: BetResultOrderStatus.success,
      // 每個 slip 下注金額應相同，直接取第一筆
      amountPerPeng: order.slips[0].amount,
      // 每個 slip 都有自己的碰數
      totalCount: order.slips.reduce((total, slip) => total + slip.count, 0),
      // 直接取下注金額
      totalAmount: order.amount,
      reward_rate: order.slips[0].reward_rate,
    }
  })

  return orders
})

const isAbleToBet = computed(() => {
  return resultOrders.value.every((order) => order.status === BetResultOrderStatus.success)
})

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

    <div class="min-h-0 flex-1 overflow-y-auto bg-white p-5">
      <div v-show="resultOrders.length > 0" class="flex flex-col">
        <div
          v-for="order in resultOrders"
          :key="order.playId"
          class="flex min-h-9 items-center gap-[5px] p-[5px]"
        >
          <template v-if="order.status === BetResultOrderStatus.success">
            <div class="flex items-center gap-[3px] p-[5px] font-arial text-base">
              <span class="w-[120px] font-bold text-wave-blue">
                {{ $t(`tiandipengBetCountType.${order.playId.split('_')[0]}`) }}
                {{
                  gameStore.activeTiandipengBetCounts[
                    order.playId.split('_')[0] as TiandipengBetCountType
                  ]
                }}
                {{ $t('tiandipengBetDashboard.peng') }}
              </span>

              <span class="text-txt-card-base">@</span>

              <span class="text-wave-red">
                {{ toFixedWithoutTrailingZero(order.reward_rate ?? '0', 2) }}
              </span>
            </div>

            <span class="font-arial font-bold text-txt-base">{{ order.totalAmount }}</span>
          </template>
          <template v-else-if="order.status === BetResultOrderStatus.error">
            <div class="text-txt-card-base">
              {{ $t(`errorCode.${getErrorMessageKey(order.errorCode)}`) }}
            </div>
          </template>
          <template v-else>
            <div>
              {{ $t(`tiandipengBetCountType.${order.playId.split('_')[0]}`) }}
              <span>[</span>
              <span class="mx-1 text-txt-attention">
                {{ $t(`shuangmianDashboard.waitingForResponse`) }}......
              </span>
              <span>]</span>
            </div>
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
