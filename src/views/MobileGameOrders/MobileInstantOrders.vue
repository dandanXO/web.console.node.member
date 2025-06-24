<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, computed, nextTick } from 'vue'
import dayjs from 'dayjs'
import { useI18n } from 'vue-i18n'
import BigNumber from 'bignumber.js'

import { useGameStore, useOrderStore } from '@/stores'
import { OrderStatus, type Order, type OrderDataType } from '@/types'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'
import { MobileDynamicSlipsContent } from './MobileSlipsContent'

const props = defineProps<{
  orderStatus: OrderStatus | 'ALL'
}>()

const { t } = useI18n()
const gameStore = useGameStore()
const orderStore = useOrderStore()

const activeRowIds = ref<Set<string>>(new Set())
const orders = ref<Order<OrderDataType<any>>[]>([])
const currentPage = ref(0)
const hasMore = ref(true)
const isLoading = ref(false)
const loadingTarget = ref<HTMLDivElement | null>(null)
const pageSize = 20 // Mobile 無法選擇 Page Size

const summaryResult = computed(() => {
  if (
    !orderStore.gameOrderTotalSummary ||
    !orderStore.gameOrderTotalSummary.amount ||
    !orderStore.gameOrderTotalSummary.refund_amount
  )
    return '-'

  return new BigNumber(orderStore.gameOrderTotalSummary?.amount || 0).minus(
    new BigNumber(orderStore.gameOrderTotalSummary?.remain_amount || 0),
  )
})

const summaryPotentialWin = computed(() => {
  console.log(orderStore.gameOrderTotalSummary)
  if (
    !orderStore.gameOrderTotalSummary ||
    !orderStore.gameOrderTotalSummary.expect_reward_amount_2 ||
    !orderStore.gameOrderTotalSummary.remain_amount
  )
    return '-'

  return new BigNumber(orderStore.gameOrderTotalSummary?.expect_reward_amount_2 || 0).minus(
    new BigNumber(orderStore.gameOrderTotalSummary?.remain_amount || 0),
  )
})

const isSameSlipAmount = (order: Order<OrderDataType<any>>) => {
  const hasSets = order.data?.slips[0]?.data.sets?.length
  const hasSet = order.data?.slips[0]?.data.set?.length
  return hasSets || hasSet
}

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
  () => [gameStore.currentGameId, gameStore.currentSpanInfo],
  ([newGameId, newSpanInfo], [oldGameId, oldSpanInfo]) => {
    if (newSpanInfo !== oldSpanInfo || !newGameId || newGameId !== oldGameId) {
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
    if (!newGameId || !newSpanInfo) return

    const status = props.orderStatus === 'ALL' ? undefined : props.orderStatus

    orderStore.getOrdersFromWs({
      page: newPage,
      size: newPageSize,
      gameId: newGameId,
      spanId: typeof newSpanInfo === 'number' ? String(newSpanInfo) : newSpanInfo?.id,
      status,
    })
  },
  { deep: true },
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

const handleRowClick = (id: string) => {
  activeRowIds.value.has(id) ? activeRowIds.value.delete(id) : activeRowIds.value.add(id)
}

const getOrderStatusText = (status: number) => {
  switch (status) {
    case OrderStatus.CREATED:
      return t('gameOrders.unsettled')
    case OrderStatus.REDEEMED:
      return t('gameOrders.settled')
    default:
      return '-'
  }
}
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
          {{ orderStore.gameOrderTotalSummary?.amount }}
        </span>
      </div>
      <div class="flex w-[100px] flex-col items-end justify-center pl-[5px]">
        <span class="text-[11px] font-[500] text-white">
          {{ $t('gameOrders.potentialWin') }}
        </span>
        <span class="text-right font-roboto text-[12px] font-[500] text-white">
          {{ summaryPotentialWin }}
        </span>
      </div>
      <div class="flex w-[100px] flex-col items-end justify-center">
        <span class="text-[11px] font-[500] text-white">{{ $t('gameOrders.return') }} </span>
        <span class="font-roboto text-[12px] font-[500] text-txt-plateB">
          {{ orderStore.gameOrderTotalSummary?.reward_amount }}
        </span>
      </div>
      <div class="flex w-[100px] flex-col items-end justify-center">
        <span class="text-[11px] font-[500] text-white">{{ $t('gameOrders.result') }} </span>
        <span class="font-roboto text-[12px] font-[500] text-txt-plateB">
          {{ summaryResult }}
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
          <template v-for="(order, index) in orders" :key="order.id">
            <tr
              class="border-t border-[#646464] last:border-b"
              :class="{
                'bg-bw-900': activeRowIds.has(order.id!),
                ' bg-black/20': !activeRowIds.has(order.id!),
              }"
              @click="handleRowClick(order.id!)"
            >
              <td class="min-w-[24px] py-[8px] text-center text-bw-300">
                {{ index + 1 }}
              </td>
              <td class="min-w-[176px] px-[5px] py-[8px]">
                <div class="flex items-center justify-between">
                  <div class="font-roboto font-bold">
                    {{ order.id }}
                  </div>
                  <span
                    class="ml-[10px] font-roboto text-[11px] font-normal leading-[18px] text-wave-red"
                  >
                    {{ getOrderStatusText(order.status as OrderStatus) }}
                  </span>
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

            <!-- 展開的詳細資訊行 -->
            <tr v-if="activeRowIds.has(order.id!)" class="last:border-b last:border-[#646464]">
              <td class="bg-[#262626] font-noto-sans-tc text-[12px]" colspan="6">
                <div class="py-[8px] pl-[27px] pr-[8px]">
                  <div class="flex flex-col">
                    <div class="flex justify-between py-[5px]">
                      <div class="font-noto-sans-tc text-[12px] text-white">
                        {{ $t(`games.${order.game?.id}`) }}
                        <span class="font-roboto font-[700] text-[#FFF7CD]">
                          {{ order.span?.code }}
                          {{ $t('gameOrders.period') }}
                        </span>
                      </div>
                      <div class="font-roboto text-[11px] text-bw-300">
                        {{ dayjs(order.slips[0]?.created_at).format('MM-DD HH:mm:ss') }}
                      </div>
                    </div>

                    <MobileDynamicSlipsContent :order="order" />

                    <!-- 碰類玩法顯示 下注金額*注數 -->
                    <div v-if="isSameSlipAmount(order)" class="pt-[5px] font-medium">
                      <span>$</span>
                      <span>{{ order.data?.slips[0].data.amount ?? '-' }}</span>
                      <span class="mx-0.5">X</span>
                      <span class="text-[#E4D37B]">
                        {{ order.slips_total }}
                      </span>
                      <span class="mx-0.5 text-[#E4D37B]">{{ $t('gameOrders.bets') }}</span>
                      <span class="mx-0.5">=</span>
                      <span>
                        ${{ order.amount ? parseFloat(order.amount).toLocaleString() : '-' }}
                      </span>
                    </div>

                    <div v-else class="pt-[5px]">
                      <span class="mr-1 font-bold text-[#E4D37B]">
                        {{
                          $t('gameOrders.totalBetsCount', {
                            count: order.slips_total,
                          })
                        }}
                      </span>
                      <span>
                        ${{ order.amount ? parseFloat(order.amount).toLocaleString() : '-' }}
                      </span>
                    </div>
                  </div>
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
</template>
