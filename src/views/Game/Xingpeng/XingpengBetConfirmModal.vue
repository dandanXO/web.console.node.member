<script setup lang="ts">
import { computed, ref } from 'vue'
import BigNumber from 'bignumber.js'

import { useGameStore } from '@/stores'
import BaseModal from '@/components/BaseModal'
import type { SocketResponseData, XingpengRspOrder, XingpengPlayId } from '@/types'

interface Props {
  onConfirm: () => void
  onCancel: () => void
}

defineProps<Props>()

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

const sets = ref<string[][]>([])

const orders = ref<
  Array<{
    play_id: string
    count: number
    amountPerPeng: string
    amount: string
  }>
>([])

const totalAmount = computed(() => BigNumber.sum(...orders.value.map((order) => order.amount)))

const playTitleKey = computed(() => {
  if (gameStore.isLianpeng) return 'xingpengBetDashboard.lianpengExpress'
  if (gameStore.isThreeZhongTwo) return 'xingpengBetDashboard.threeZhongTwo'
  if (gameStore.isTwoZhongTe) return 'xingpengBetDashboard.twoZhongTe'
  if (gameStore.isZhupeng) return 'xingpengBetDashboard.zhupeng'
  if (gameStore.isShuangxingLianzhupeng) return 'xingpengBetDashboard.shuangxinglianzhupeng'
  if (gameStore.isShuanglianpeng) return 'xingpengBetDashboard.shuanglianpeng'
  return ''
})

const showModal = (data: SocketResponseData<{ test: boolean; orders: XingpengRspOrder[] }>) => {
  // 先依照星碰玩法排序
  data.msg.orders.sort(
    (a, b) => playInOrders.indexOf(a.play_id!) - playInOrders.indexOf(b.play_id!),
  )

  // 直接取一筆 order 的 sets 當作選球組合(因為是同一個 REQ)
  sets.value = data.msg.orders[0].data?.slips?.[0].data.sets ?? []

  // 將每個碰法的訂單整理出 每碰金額 * 碰數 = 總額
  orders.value = data.msg.orders.map((order) => ({
    // 取主玩法字段
    play_id: order.play_id!.split('_')[0],
    // 目前一注單都是一碰
    count: order.slips.length,
    // 只取一筆 slip 的 amount 當作每碰金額(因為是同一個 REQ)
    amountPerPeng: order.slips![0].amount!,
    // 訂單金額即為總額
    amount: order.amount!,
  }))

  modal.value?.showModal()
}

const close = () => {
  modal.value?.close()
}

defineExpose({ showModal, close })
</script>
<template>
  <BaseModal
    ref="modal"
    :confirm-button-text="$t('shuangmianDashboard.betConfirm')"
    show-close-button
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

      <div class="px-[5px]">
        <div class="font-bold text-wave-blue" v-for="(set, setIndex) in sets" :key="setIndex">
          <span v-for="(num, numIndex) in set" :key="num" class="mr-2">
            <span>{{ num }}</span>
            <span v-if="numIndex < set.length - 1">,</span>
          </span>
        </div>
      </div>

      <!-- <div
      v-show="
        slip.play_id !==
        gameStore.testBetConfirmSlips[gameStore.testBetConfirmSlips.length - 1].play_id
      "
      class="divider my-[5px] before:h-[1px] before:bg-[#E8E8E8] after:h-[1px] after:bg-[#E8E8E8]"
    ></div> -->

      <div
        class="px-[5px] text-[14px] font-medium text-bw-800"
        v-for="order in orders"
        :key="order.play_id"
      >
        <span>{{ $t(`xingpengBetCountType.${order.play_id}`) }}</span>
        <span>(每碰</span>
        <span class="px-0.5 font-bold text-txt-attention">{{ order.amountPerPeng }}</span>
        <span>元 x</span>
        <span class="px-0.5 font-bold text-wave-blue">{{ order.count }}</span>
        <span>碰)=</span>
        <span class="px-0.5 font-bold text-txt-attention">${{ order.amount }}</span>
      </div>
    </div>

    <!-- 底部總覽 -->
    <div
      class="mx-[-20px] flex items-center justify-center bg-bw-100 px-4 py-2 font-arial text-[15px] font-[700]"
    >
      <div class="text-txt-card-title font-[700]">
        {{ $t('shuangmianDashboard.slipsCount') }}
      </div>
      <div
        class="divider divider-horizontal mx-[5px] w-[5px] before:w-[1px] before:bg-[#C8C8C8] after:w-[1px] after:bg-[#C8C8C8]"
      ></div>
      <div class="font-[700] text-wave-blue">{{ orders.length }}</div>

      <div class="text-txt-card-title ml-auto font-[700]">
        {{ $t('shuangmianDashboard.betAmount') }}
      </div>
      <div
        class="divider divider-horizontal mx-[5px] w-[5px] before:w-[1px] before:bg-[#C8C8C8] after:w-[1px] after:bg-[#C8C8C8]"
      ></div>
      <div class="font-[700] text-wave-red">{{ totalAmount }}</div>
    </div>
  </BaseModal>
</template>
