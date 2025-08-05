<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, computed, nextTick } from 'vue'
import BigNumber from 'bignumber.js'
import { useRoute } from 'vue-router'

import { useGameStore, useOrderStore } from '@/stores'
import { OrderStatus, type Order, type OrderDataType, type GameTypeId } from '@/types'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'

import MobileSlipsBottomSheet from './MobileSlipsBottomSheet.vue'
import { getOrderStatusClass, getOrderStatusText } from './utils'
import { usePlayTypeText } from '@/composables'

const props = defineProps<{
  orderStatus: OrderStatus | 'ALL'
}>()

const gameStore = useGameStore()
const orderStore = useOrderStore()
const { getPlayTypeText } = usePlayTypeText()
const route = useRoute()

const activeRowIds = ref<Set<string>>(new Set())
const orders = ref<Order<OrderDataType<any>>[]>([])
const currentPage = ref(0)
const hasMore = ref(true)
const isLoading = ref(false)
const loadingTarget = ref<HTMLDivElement | null>(null)
const pageSize = 20 // Mobile 無法選擇 Page Size
const activeOrder = ref<Order<OrderDataType<any>> | null>(null)

const summaryResult = computed(() => {
  if (
    !orderStore.gameOrderTotalSummary ||
    !orderStore.gameOrderTotalSummary.amount ||
    !orderStore.gameOrderTotalSummary.refund_amount
  )
    return 0

  return new BigNumber(orderStore.gameOrderTotalSummary?.amount || 0).minus(
    new BigNumber(orderStore.gameOrderTotalSummary?.remain_amount || 0),
  )
})

const summaryPotentialWin = computed(() => {
  if (
    !orderStore.gameOrderTotalSummary ||
    !orderStore.gameOrderTotalSummary.expect_reward_amount_2 ||
    !orderStore.gameOrderTotalSummary.remain_amount
  )
    return 0

  return new BigNumber(orderStore.gameOrderTotalSummary?.expect_reward_amount_2 || 0).minus(
    new BigNumber(orderStore.gameOrderTotalSummary?.remain_amount || 0),
  )
})

const observer = new IntersectionObserver(
  (entries) => {
    const target = entries[0]
    if (target.isIntersecting && hasMore.value && !isLoading.value) {
      loadNextPage()
    }
  },
  {
    threshold: 0.5,
    rootMargin: '100px',
  },
)

const loadNextPage = async () => {
  if (isLoading.value || !hasMore.value) return

  isLoading.value = true
  currentPage.value++
}

const getOrderBetResultObject = (order: Order<OrderDataType>) => {
  const expectRewardAmount2 = new BigNumber(order.expect_reward_amount_2 || 0)
  const remainAmount = new BigNumber(order.remain_amount || 0)
  const rewardAmount = new BigNumber(order.reward_amount || 0)
  const refundAmount = new BigNumber(order.refund_amount || 0)

  return {
    potentialWin: expectRewardAmount2.minus(remainAmount).toString(), // 可贏
    returnAmount: rewardAmount.toString(), // 返還
    result: refundAmount.minus(remainAmount).toString(), // 結果
  }
}

watch(
  () => [gameStore.currentGameId, gameStore.currentSpanInfo, props.orderStatus],
  ([newGameId, newSpanInfo, newOrderStatus], [oldGameId, oldSpanInfo, oldOrderStatus]) => {
    if (
      newSpanInfo !== oldSpanInfo ||
      !newGameId ||
      newGameId !== oldGameId ||
      newOrderStatus !== oldOrderStatus
    ) {
      currentPage.value = 1
      orders.value = []
      hasMore.value = true
      isLoading.value = false
      return
    }
  },
  { deep: true },
)

watch(
  () => [
    currentPage.value,
    pageSize,
    gameStore.currentGameId,
    gameStore.currentSpanInfo,
    props.orderStatus,
  ],
  ([newPage, newPageSize, newGameId, newSpanInfo]) => {
    if (route.name !== 'lobby-orders' && !newSpanInfo) {
      return
    }

    const status = props.orderStatus === 'ALL' ? undefined : props.orderStatus

    orderStore.getOrdersFromWs({
      page: newPage as number,
      size: newPageSize as number,
      gameId: route.name === 'lobby-orders' ? undefined : (newGameId as GameTypeId),
      spanId: route.name === 'lobby-orders' ? undefined : gameStore.currentSpanInfo?.id,
      status,
    })
  },
  { deep: true, immediate: true },
)

watch(
  () => orderStore.gameOrders,
  (newOrders) => {
    if (!newOrders) {
      isLoading.value = false
      return
    }

    if (currentPage.value === 1) {
      orders.value = newOrders
    } else {
      orders.value = [...orders.value, ...newOrders]
    }

    hasMore.value = newOrders.length >= pageSize
    isLoading.value = false
  },
  {
    immediate: true,
  },
)

const resetBasicCondition = () => {
  // 如果已經有資料，去其他頁面再回來，會發生資料無法重載的問題， 所以需要重置
  currentPage.value = 0
  orders.value = []
  hasMore.value = true
  isLoading.value = false
}

/**
 * 點擊投注列表 row
 */
const handleRowClick = (id: string) => {
  const order = orders.value.find((order) => order.id === id)

  if (!order) return

  activeOrder.value = order
}

onMounted(async () => {
  resetBasicCondition()

  await nextTick()
  gameStore.getGamesFromWs()
  if (loadingTarget.value) {
    observer.observe(loadingTarget.value)
  }
})

onUnmounted(() => {
  observer.disconnect()
})
</script>

<template>
  <div class="w-full overflow-x-auto bg-[#2B2B2B]">
    <div
      class="flex h-[48px] w-full min-w-[456px] items-center bg-[#2B2B2B] px-[5px] pb-[9px] pt-[8px]"
    >
      <div class="w-[26px] px-[2px]">
        <span class="font-noto-sans-tc text-[11px] text-white">{{ $t('gameOrders.sum') }} </span>
      </div>

      <div class="flex w-[100px] flex-col items-end justify-start pl-[5px]">
        <span class="text-[11px] font-[500] text-white">{{ $t('gameOrders.betAmount') }} </span>
        <span class="font-roboto text-[12px] font-[500] text-[#FFEC87]">
          {{ toFixedWithoutTrailingZero(orderStore.gameOrderTotalSummary?.amount, 0) }}
        </span>
      </div>
      <div class="flex w-[100px] flex-col items-end justify-center pl-[5px]">
        <span class="text-[11px] font-[500] text-white">
          {{ $t('gameOrders.potentialWin') }}
        </span>
        <span class="text-right font-roboto text-[12px] font-[500] text-white">
          {{ toFixedWithoutTrailingZero(Number(summaryPotentialWin), 0) || '-' }}
        </span>
      </div>
      <div class="flex w-[100px] flex-col items-end justify-center">
        <span class="text-[11px] font-[500] text-white">{{ $t('gameOrders.return') }} </span>
        <span class="font-roboto text-[12px] font-[500] text-txt-plateB">
          {{ toFixedWithoutTrailingZero(orderStore.gameOrderTotalSummary?.reward_amount, 0) }}
        </span>
      </div>
      <div class="flex w-[100px] flex-col items-end justify-center">
        <span class="text-[11px] font-[500] text-white">{{ $t('gameOrders.result') }} </span>
        <span class="font-roboto text-[12px] font-[500] text-txt-plateB">
          {{ toFixedWithoutTrailingZero(Number(summaryResult), 0) || '-' }}
        </span>
      </div>
    </div>

    <!-- 投注列表 -->
    <div class="max-h-[calc(100dvh-200px)] w-full min-w-[555px] overflow-y-auto">
      <table class="w-full">
        <thead>
          <tr class="border-b-[3px] border-[#FFEC87] bg-[#646464] font-noto-sans-tc">
            <th class="text-left text-[12px] text-white"></th>
            <th class="w-[205px] py-[6px] text-left text-[12px] text-white">
              <div class="flex justify-between px-[5px]">
                <span class="font-[500]">{{ $t('gameOrders.betAmount') }}</span>
                <span class="font-[500]">{{ $t('gameOrders.balanceAfterBet') }}</span>
              </div>
            </th>
            <th class="min-w-[96px] px-[5px] text-right text-[12px] font-[500] text-white">
              {{ $t('gameOrders.potentialWin') }}
            </th>
            <th class="min-w-[96px] px-[5px] text-right text-[12px] font-[500] text-white">
              {{ $t('gameOrders.return') }}
            </th>
            <th class="min-w-[96px] px-[5px] text-right text-[12px] font-[500] text-white">
              {{ $t('gameOrders.result') }}
            </th>
          </tr>
        </thead>

        <tbody class="bg-[#494949] px-[5px] font-roboto text-[12px] text-white">
          <template v-for="order in orders" :key="order.id">
            <tr
              class="border-t border-[#646464] last:border-b"
              :class="{
                'bg-bw-900': activeRowIds.has(order.id!),
                ' bg-black/20': !activeRowIds.has(order.id!),
              }"
              @click="handleRowClick(order.id!)"
            >
              <td class="min-w-[176px] px-[5px] py-[8px]" colspan="2">
                <div class="flex items-center justify-between">
                  <div class="font-roboto font-bold">
                    {{ order.id }}
                  </div>
                  <span
                    class="ml-[10px] font-roboto text-[11px] font-normal leading-[18px]"
                    :class="getOrderStatusClass(order.status as OrderStatus)"
                  >
                    {{ getOrderStatusText(order.status as OrderStatus) }}
                  </span>
                </div>
                <div class="text-[11px]">
                  {{ getPlayTypeText(order) }}
                </div>
                <div class="flex items-center justify-between">
                  <div class="text-[#FFEC87]">
                    {{
                      new BigNumber(order.amount ?? 0).toNumber().toLocaleString('en-US', {
                        maximumFractionDigits: 0,
                      })
                    }}
                  </div>
                  <div class="text-right text-bw-100">
                    {{ toFixedWithoutTrailingZero(order.balance_after_created || 0, 0) }}
                  </div>
                </div>
              </td>

              <td>
                <div class="pt-[18px] text-right text-bw-100">
                  {{
                    toFixedWithoutTrailingZero(getOrderBetResultObject(order).potentialWin || 0, 0)
                  }}
                </div>
              </td>
              <td>
                <div class="pt-[18px] text-right text-txt-plateB">
                  {{
                    toFixedWithoutTrailingZero(getOrderBetResultObject(order).returnAmount || 0, 0)
                  }}
                </div>
              </td>
              <td class="pr-[5px]">
                <div class="min-w-[100px] pt-[18px] text-right text-txt-plateB">
                  {{ toFixedWithoutTrailingZero(getOrderBetResultObject(order).result || 0, 0) }}
                </div>
              </td>
            </tr>
          </template>
        </tbody>
      </table>

      <div ref="loadingTarget" class="w-[100vw] py-4 text-center text-white">
        <template v-if="hasMore">
          <span class="loading loading-spinner loading-xs"></span>
        </template>
      </div>
    </div>
  </div>

  <MobileSlipsBottomSheet :active-order="activeOrder" @close="activeOrder = null" />
</template>
