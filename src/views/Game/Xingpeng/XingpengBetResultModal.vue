<script setup lang="ts">
import { computed, ref } from 'vue'
import BigNumber from 'bignumber.js'

import { useGameStore } from '@/stores'
import BaseModal from '@/components/BaseModal'
import type {
  XingpengBetReqMsg,
  XingpengBetRspData,
  XingpengRspOrder,
  XingpengReqOrder,
  XingpengPlayId,
} from '@/types'

interface Props {
  onConfirm: () => void
  onCancel: () => void
}

defineProps<Props>()

enum OrderStatus {
  pending = 'pending',
  success = 'success',
  error = 'error',
}

const playInOrders: string[] = [
  'XINGPENG2_LIANPENG',
  'XINGPENG3_LIANPENG',
  'XINGPENG4_LIANPENG',
  'XINGPENG5_LIANPENG',
  'XINGPENG2_ZHUPENG',
  'XINGPENG3_ZHUPENG',
  'XINGPENG4_ZHUPENG',
  'XINGPENG5_ZHUPENG',
  'XINGPENG3_LIANZHUPENG',
  'XINGPENG4_SHUANGLIANPENG',
] satisfies XingpengPlayId[]

const gameStore = useGameStore()

const modal = ref<InstanceType<typeof BaseModal> | null>(null)

const reqOrders = ref<XingpengReqOrder[]>([])

const rspOrders = ref<XingpengRspOrder[]>([])

/** 按照預定順序排列下注玩法 */
const sortedPlayIds = computed(() =>
  reqOrders.value
    .slice()
    .sort((a, b) => playInOrders.indexOf(a.play_id!) - playInOrders.indexOf(b.play_id!))
    .map((order) => order.play_id),
)

const sets = computed(() => {
  // 直接取一筆 order 的 sets 當作選球組合(因為是同一個 REQ)
  return reqOrders.value[0]?.slips?.[0].data.sets ?? []
})

const totalAmount = computed(() => {
  return BigNumber.sum(...rspOrders.value.map((order) => order.amount))
})

const resultOrders = computed(() => {
  const orders = sortedPlayIds.value.map((playId) => {
    // 每個星碰玩法應只有一個 order
    const order = rspOrders.value.find((order) => order.play_id === playId)
    if (!order)
      // 等待回應
      return {
        playId,
        status: OrderStatus.pending,
      }

    const isSuccess = order.slips[0] && order.slips.every((slip) => !slip.error)
    if (!isSuccess)
      // 錯誤 order
      return {
        playId,
        status: OrderStatus.error,
        errorCode: order.slips[0].error?.code,
      }

    // 成功 order
    return {
      playId,
      status: OrderStatus.success,
      // 每個 slip 下注金額應相同，直接取第一筆
      amountPerPeng: order.slips[0].amount,
      // 每個 slip 都有自己的碰數
      totalCount: order.slips.reduce((total, slip) => total + slip.count, 0),
      // 直接取下注金額
      totalAmount: order.amount,
    }
  })

  return orders
})

const isAbleToBet = computed(() => {
  return resultOrders.value.every((order) => order.status === OrderStatus.success)
})

const playTitleKey = computed(() => {
  if (gameStore.isLianpeng) return 'xingpengBetDashboard.lianpengExpress'
  if (gameStore.isThreeZhongTwo) return 'xingpengBetDashboard.threeZhongTwo'
  if (gameStore.isTwoZhongTe) return 'xingpengBetDashboard.twoZhongTe'
  if (gameStore.isZhupeng) return 'xingpengBetDashboard.zhupeng'
  if (gameStore.isShuangxingLianzhupeng) return 'xingpengBetDashboard.shuangxinglianzhupeng'
  if (gameStore.isShuanglianpeng) return 'xingpengBetDashboard.shuanglianpeng'
  return ''
})

// 開啟彈窗
// 因為星碰下注是一次送多個 Order，所以能預先知道總共要收到幾個RSP
const open = (reqMsg: XingpengBetReqMsg) => {
  // 先依照星碰玩法排序
  reqOrders.value = reqMsg.data.orders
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

defineExpose({ open, close, addRspData })
</script>
<template>
  <BaseModal
    ref="modal"
    :confirm-button-text="$t('shuangmianDashboard.betConfirm')"
    show-close-button
    :show-confirm-button="isAbleToBet"
    @onConfirmModal="onConfirm"
    @onCloseModal="onCancel"
    class="min-w-[500px]"
  >
    <template #title>
      <div
        class="absolute bottom-[-10px] left-[-20px] right-[-20px] border-b border-[#ECECEC]"
      ></div>
      <div class="flex items-center text-[16px] font-[700]">
        {{ gameStore.currentGameInfo?.name }}
        <span class="px-[5px] text-[16px] font-[700] text-wave-blue">
          {{ gameStore.currentGameInfo?.span?.code }}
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
        <template v-if="gameStore.isLianpeng">
          <div
            class="text-lg font-bold text-wave-blue"
            v-for="(set, setIndex) in sets"
            :key="setIndex"
          >
            <span v-for="(num, numIndex) in set" :key="num" class="mr-1">
              <span>{{ num }}</span>
              <span v-if="numIndex < set.length - 1">,</span>
            </span>
          </div>
        </template>

        <template v-if="gameStore.isZhupeng">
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

        <template v-if="gameStore.isShuangxingLianzhupeng">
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
          <span class="mr-2">{{ $t(`xingpengBetCountType.${order.playId.split('_')[0]}`) }}</span>
          <template v-if="order.status === OrderStatus.success">
            <span>(每碰</span>
            <span class="px-0.5 font-bold text-txt-attention">{{ order.amountPerPeng }}</span>
            <span>元 x</span>
            <span class="px-0.5 font-bold text-wave-blue">{{ order.totalCount }}</span>
            <span>碰)=</span>
            <span class="px-0.5 font-bold text-txt-attention">${{ order.totalAmount }}</span>
          </template>

          <template v-else-if="order.status === OrderStatus.error">
            <span class="text-txt-card-base">{{ $t(`errorCode.${order.errorCode}`) }}</span>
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
