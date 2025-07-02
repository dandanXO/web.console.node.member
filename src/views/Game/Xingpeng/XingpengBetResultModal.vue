<script setup lang="ts">
import { computed, ref, toRef } from 'vue'

import { useGameStore, useXingpengPlayStore } from '@/stores'
import { useXingpengBetResult } from '@/composables'
import { BetResultOrderStatus, type XingpengBetReqMsg, type XingpengBetRspData } from '@/types'
import BaseModal from '@/components/BaseModal'
import { getErrorMessageKey } from '@/utils/error'

interface Props {
  betReqMsg?: XingpengBetReqMsg
  showConfirmLoading?: boolean
}

interface Emits {
  (e: 'confirm'): void
  (e: 'dismiss'): void
}

const props = defineProps<Props>()

defineEmits<Emits>()

const modal = ref<InstanceType<typeof BaseModal> | null>(null)

const gameStore = useGameStore()
const selfPlayStore = useXingpengPlayStore()

const { reqOrders, rspOrders, sets, totalAmount, resultOrders, isAbleToBet } = useXingpengBetResult(
  toRef(() => props.betReqMsg),
)

const playTitleKey = computed(() => {
  if (selfPlayStore.isLianpeng) return 'xingpengBetDashboard.lianpengExpress'
  if (selfPlayStore.isThreeZhongTwo) return 'xingpengBetDashboard.threeZhongTwo'
  if (selfPlayStore.isTwoZhongTe) return 'xingpengBetDashboard.twoZhongTe'
  if (selfPlayStore.isZhupeng) return 'xingpengBetDashboard.zhupeng'
  if (selfPlayStore.isShuangxingLianzhupeng) return 'xingpengBetDashboard.shuangxinglianzhupeng'
  if (selfPlayStore.isShuanglianpeng) return 'xingpengBetDashboard.shuanglianpeng'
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
const addRspData = (rspData: XingpengBetRspData) => {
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
    :show-confirm-loading="showConfirmLoading"
    :show-confirm-button="isAbleToBet"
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
        {{ $t('play.XINGPENG') }} - {{ $t(playTitleKey) }}
      </div>

      <!-- TODO: refactor with <ZhupengLikeSelectedNumberList /> -->
      <div class="px-[5px]">
        <template v-if="selfPlayStore.isLianpeng">
          <div
            class="flex flex-1 flex-wrap text-lg font-bold text-wave-blue"
            v-for="(set, setIndex) in sets"
            :key="setIndex"
          >
            <span v-for="(num, numIndex) in set" :key="num" class="mr-1">
              <span>{{ num }}</span>
              <span v-if="numIndex < set.length - 1">,</span>
            </span>
          </div>
        </template>

        <template v-if="selfPlayStore.isZhupeng">
          <div
            class="flex items-center gap-2.5 border-b border-bw-100 py-[5px]"
            v-for="(set, setIndex) in sets"
            :key="setIndex"
          >
            <div
              class="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#727272] text-[11px] text-white"
            >
              {{ setIndex + 1 }}
            </div>
            <div class="flex flex-1 flex-wrap text-lg font-bold text-wave-blue">
              <span v-for="(num, numIndex) in set" :key="num" class="mr-1">
                <span>{{ num }}</span>
                <span v-if="numIndex < set.length - 1">,</span>
              </span>
            </div>
          </div>
        </template>

        <template v-if="selfPlayStore.isShuangxingLianzhupeng">
          <div
            class="flex items-center gap-2.5 border-b border-bw-100 py-[5px]"
            v-for="(set, setIndex) in sets"
            :key="setIndex"
          >
            <div
              class="flex h-[18px] items-center justify-center rounded-full bg-[#727272] px-2 text-[11px] text-white"
            >
              {{
                setIndex === 0
                  ? $t('xingpengBetDashboard.lian2xing')
                  : $t('xingpengBetDashboard.zhu3xing')
              }}
            </div>
            <div class="flex flex-1 flex-wrap text-lg font-bold text-wave-blue">
              <span v-for="(num, numIndex) in set" :key="num" class="mr-1">
                <span>{{ num }}</span>
                <span v-if="numIndex < set.length - 1">,</span>
              </span>
            </div>
          </div>
        </template>
      </div>

      <div class="flex flex-col gap-px">
        <div
          class="px-[5px] text-[14px] font-medium text-bw-800"
          v-for="order in resultOrders"
          :key="order.playId"
        >
          <span class="mr-px">{{ $t(`xingpengBetCountType.${order.playId.split('_')[0]}`) }}</span>
          <template v-if="order.status === BetResultOrderStatus.success">
            <span class="mx-px">({{ $t('xingpengBetDashboard.perPeng') }}</span>
            <span class="mx-0.5 font-bold text-txt-attention">{{ order.amountPerPeng }}</span>
            <span class="mx-px">{{ $t('xingpengBetDashboard.yuan') }}</span>
            <span class="mx-px">x</span>
            <span class="mx-0.5 font-bold text-wave-blue">{{ order.totalCount }}</span>
            <span class="mx-px">{{ $t('xingpengBetDashboard.peng') }})</span>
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
