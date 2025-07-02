<script setup lang="ts">
import { computed, ref, toRef } from 'vue'

import { useGameStore, useDuoxuanPlayStore } from '@/stores'
import { tKey } from '@/utils/i18n'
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

const { reqOrders, rspOrders, set, totalAmount, resultOrders, isAbleToBet } = useDuoxuanBetResult(
  toRef(() => props.betReqMsg),
)

const playTitleKey = computed(() => {
  if (selfPlayStore.isDuoxuanFuxuan) return tKey('duoxuanBetDashboard.fuxuanBet')
  return ''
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
    <div class="flex flex-col gap-[10px] py-[15px]">
      <div class="font-bold text-txt-card-tit">
        {{ $t(`duoxuanPlay.${selfPlayStore.currentDuoxuanId}`) }} - {{ $t(playTitleKey) }}
      </div>

      <div class="px-[5px]">
        <template v-if="selfPlayStore.isDuoxuanFuxuan">
          <div class="flex flex-1 flex-wrap text-lg font-bold text-wave-blue">
            <span v-for="(num, numIndex) in set" :key="num" class="mr-1">
              <span>{{ num }}</span>
              <span v-if="numIndex < set.length - 1">,</span>
            </span>
          </div>
        </template>
      </div>

      <div class="flex flex-col gap-px">
        <div
          class="px-[5px] text-[14px] font-medium text-bw-800"
          v-for="(order, orderIdx) in resultOrders"
          :key="orderIdx"
        >
          <span class="mr-px">{{ $t(`duoxuanPlay.${selfPlayStore.currentDuoxuanId}`) }}</span>

          <template v-if="order.status === BetResultOrderStatus.success">
            <span class="mx-px">(每碰</span>
            <span class="mx-0.5 font-bold text-txt-attention">{{ order.amountPerPeng }}</span>
            <span class="mx-px">元</span>
            <span class="mx-px">x</span>
            <span class="mx-0.5 font-bold text-wave-blue">{{ order.totalCount }}</span>
            <span class="mx-px">碰)</span>
            <span class="mx-px">=</span>
            <span class="mx-0.5 font-bold text-txt-attention">${{ order.totalAmount }}</span>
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
      <div class="font-[700] text-wave-blue">{{ reqOrders.length }}</div>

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
