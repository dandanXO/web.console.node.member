<script setup lang="ts">
import { ref, toRef, computed, watch } from 'vue'

import { useGameStore, useDuoxuanPlayStore } from '@/stores'
import { getErrorMessageKey } from '@/utils/error'
import { useDuoxuanBetResult } from '@/composables'
import { BetResultOrderStatus, type DuoxuanBetReqMsg, type DuoxuanBetRspData } from '@/types'
import BaseModal from '@/components/BaseModal'

interface Props {
  betReqMsg?: DuoxuanBetReqMsg
  showConfirmLoading?: boolean
}

interface Emits {
  (e: 'confirm'): void
  (e: 'dismiss'): void
}

const props = defineProps<Props>()

defineEmits<Emits>()

const modal = ref<InstanceType<typeof BaseModal> | null>(null)

const selfPlayStore = useDuoxuanPlayStore()
const gameStore = useGameStore()

const { rspOrders, totalAmount, resultOrders, isAbleToBet } = useDuoxuanBetResult(
  toRef(() => props.betReqMsg),
)

const totalCount = computed(() => {
  return resultOrders.value.reduce((total, order) => total + (order.totalCount ?? 0), 0)
})

// 開啟彈窗
// 因為星碰下注是一次送多個 Order，所以能預先知道總共要收到幾個RSP
const showModal = () => {
  // 先依照星碰玩法排序
  rspOrders.value = []
  modal.value?.showModal()
}

// 將後端回傳的 RSP 加進彈窗內容
const addRspData = (rspData: DuoxuanBetRspData) => {
  rspOrders.value.push(...rspData.msg.orders)
}

const close = () => {
  modal.value?.close()
}

defineExpose({ showModal, close, addRspData })
</script>
<template>
  <BaseModal
    ref="modal"
    :confirm-button-text="$t('shuangmianDashboard.betConfirm')"
    show-close-button
    :show-confirm-button="isAbleToBet"
    :show-confirm-loading="showConfirmLoading"
    @confirm="$emit('confirm')"
    @dismiss="$emit('dismiss')"
    class="min-w-[500px]"
  >
    <template #title>
      <div
        class="absolute bottom-[-10px] left-[-20px] right-[-20px] border-b border-[#ECECEC]"
      ></div>
      <div class="flex items-center text-[16px] font-[700]">
        {{ gameStore.currentGameSetting?.name }}
        <span class="px-[5px] text-[16px] font-[700] text-wave-blue">
          {{ gameStore.currentGameSetting?.span?.code }}
        </span>
        {{ $t('shuangmianDashboard.span') }}
      </div>
    </template>

    <!-- 下注內容 -->
    <div class="flex flex-col py-[15px]">
      <div class="mb-[5px] font-bold text-txt-card-tit">
        {{ $t(`duoxuanPlay.${selfPlayStore.currentDuoxuanId}`) }} -
        {{ $t('duoxuanBetDashboard.duozuBet') }}
      </div>

      <div class="flex flex-col">
        <div
          class="flex items-center px-3 text-[15px] font-medium text-bw-800"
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
    </div>

    <!-- 底部總覽 -->
    <div
      class="mx-[-20px] flex items-center justify-center bg-bw-100 px-4 py-2 font-arial text-[15px] font-[700]"
    >
      <div class="font-bold text-txt-card-tit">
        {{ $t('shuangmianDashboard.slipsCount') }}
      </div>
      <div
        class="divider divider-horizontal mx-[5px] w-[5px] before:w-[1px] before:bg-[#C8C8C8] after:w-[1px] after:bg-[#C8C8C8]"
      ></div>
      <div class="font-[700] text-wave-blue">{{ totalCount }}</div>

      <div class="ml-auto font-bold text-txt-card-tit">
        {{ $t('shuangmianDashboard.betAmount') }}
      </div>
      <div
        class="divider divider-horizontal mx-[5px] w-[5px] before:w-[1px] before:bg-[#C8C8C8] after:w-[1px] after:bg-[#C8C8C8]"
      ></div>
      <div class="font-[700] text-wave-red">{{ totalAmount.isNaN() ? '-' : totalAmount }}</div>
    </div>
  </BaseModal>
</template>
