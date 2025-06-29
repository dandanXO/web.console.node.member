<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import BigNumber from 'bignumber.js'

import { useGameStore, useTiandipengPlayStore } from '@/stores'
import { getErrorMessageKey } from '@/utils/error'
import {
  BetResultOrderStatus,
  type XingpengBetReqMsg,
  type XingpengBetRspData,
  type XingpengRspOrder,
  type TiandipengPlayId,
} from '@/types'
import BaseModal from '@/components/BaseModal'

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

const { t } = useI18n()
const selfPlayStore = useTiandipengPlayStore()
const gameStore = useGameStore()

const playInOrders: string[] = [
  'TIANDIPENG2_LIANPENG',
  'TIANDIPENG3_LIANPENG',
  'TIANDIPENG3_ZHUPENG',
] satisfies TiandipengPlayId[]

const rspOrders = ref<XingpengRspOrder[]>([])

const reqOrders = computed(() => props.betReqMsg?.data.orders ?? [])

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
    }
  })

  return orders
})

const isAbleToBet = computed(() => {
  return resultOrders.value.every((order) => order.status === BetResultOrderStatus.success)
})

const resetRspOrders = () => {
  rspOrders.value = []
}

const modal = ref<InstanceType<typeof BaseModal> | null>(null)

const title = computed(() => {
  if (selfPlayStore.isTianLianpeng)
    return `${t('play.TIANDIPENG')} -  ${t('tiandipengBetDashboard.tianlianpeng')}`
  if (selfPlayStore.isTianZhupeng)
    return `${t('play.TIANDIPENG')} -  ${t('tiandipengBetDashboard.tianzhupeng')}`
  return ''
})

const showModal = () => {
  resetRspOrders()
  modal.value?.showModal()
}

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
        {{ title }}
      </div>
      <!-- TODO: refactor with <ZhupengLikeSelectedNumberList /> -->
      <div class="px-[5px]">
        <template v-if="selfPlayStore.isTianLianpeng">
          <div
            v-for="(set, setIndex) in sets"
            :key="setIndex"
            class="border-color-[#ececec] mb-[5px] flex items-center border-b py-[5px]"
          >
            <div
              class="mr-[10px] flex min-h-[18px] min-w-[40px] items-center justify-center rounded-[20px] bg-[#727272] px-[9px] font-arial text-[11px] font-[700] text-white"
            >
              {{
                setIndex === 0
                  ? $t('tiandipengPillarPicker.tema')
                  : $t('tiandipengPillarPicker.zhengma')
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

        <template v-if="selfPlayStore.isTianZhupeng">
          <div
            class="flex items-center gap-2.5 border-b border-bw-100 py-[5px]"
            v-for="(set, setIndex) in sets"
            :key="setIndex"
          >
            <div
              class="mr-[10px] flex min-h-[18px] min-w-[40px] items-center justify-center rounded-[20px] bg-[#727272] px-[9px] font-arial text-[11px] font-[700] text-white"
              :class="{ 'min-w-[25px]': setIndex !== 0 }"
            >
              {{ setIndex === 0 ? $t('tiandipengPillarPicker.tema') : setIndex }}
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
          <span class="mr-2">{{ $t(`tiandipengBetCountType.${order.playId.split('_')[0]}`) }}</span>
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
