<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, computed, nextTick } from 'vue'
import dayjs from 'dayjs'
import { useI18n } from 'vue-i18n'
import BigNumber from 'bignumber.js'

import { SpanStatus, type Order, type Slip, type OrderDataType } from '@/types'
import { useGameStore } from '@/stores'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'

const props = defineProps<{
  spanStatus: SpanStatus | 'ALL'
}>()

const gameStore = useGameStore()
const { t } = useI18n()

const activeRowId = ref<string | undefined>(undefined)
const orders = ref<Order<OrderDataType>[]>([])
const currentPage = ref(0)
const hasMore = ref(true)
const isLoading = ref(false)
const loadingTarget = ref<HTMLDivElement | null>(null)
const pageSize = 20 // Mobile 無法選擇 Page Size

const summaryResult = computed(() => {
  if (
    !gameStore.gameOrderTotalSummary ||
    !gameStore.gameOrderTotalSummary.amount ||
    !gameStore.gameOrderTotalSummary.refund_amount
  )
    return '-'

  return new BigNumber(gameStore.gameOrderTotalSummary?.amount || 0).minus(
    new BigNumber(gameStore.gameOrderTotalSummary?.remain_amount || 0),
  )
})

const summaryPotentialWin = computed(() => {
  if (
    !gameStore.gameOrderTotalSummary ||
    !gameStore.gameOrderTotalSummary.expect_reward_amount_2 ||
    !gameStore.gameOrderTotalSummary.remain_amount
  )
    return '-'

  return new BigNumber(gameStore.gameOrderTotalSummary?.expect_reward_amount_2 || 0).minus(
    new BigNumber(gameStore.gameOrderTotalSummary?.remain_amount || 0),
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
  () => [currentPage.value, pageSize, gameStore.currentGameId, gameStore.currentSpanInfo],
  ([newPage, newPageSize, newGameId, newSpanInfo]) => {
    if (!newGameId) return

    const status = props.spanStatus === 'ALL' ? undefined : props.spanStatus

    gameStore.getOrdersFromWs({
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
  () => gameStore.gameOrders,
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

const handleRowClick = (index: string | undefined) => {
  if (activeRowId.value === index) {
    activeRowId.value = undefined
  } else {
    activeRowId.value = index
  }
}

const getOrderStatusText = (status: number) => {
  switch (status) {
    case SpanStatus.created:
      return t('gameOrders.unsettled')
    case SpanStatus.closedAndRedeemed:
      return t('gameOrders.settled')
    default:
      return '-'
  }
}

const getPlayTypeText = (order: Order<OrderDataType>) => {
  if (order.slips.length === 0) return ''

  const playId = order.slips[0].play_id
  if (!order.slips[0].data?.data?.serial) return t(`play.${playId}`)

  return `${t(`play.${playId}`)} - ${t(`gameOrders.serial.${order.slips[0].data?.data?.serial}`)}`
}

const getSlipBallText = (slip: Slip) => {
  const playId = slip.play_id
  const slipData = slip.data?.data
  switch (playId) {
    case 'QIUSE':
      return t(`qiuse.${slipData?.symbol}`)
    case 'QUANCHE_SHUANGMIAN':
    case 'TEMA_SHUANGMIAN':
    case 'ZHENGMA_SHUANGMIAN':
      return t(`shuangmian.${slipData?.symbol}`)
    default:
      return slipData?.number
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
        <span class="font-roboto text-[12px] font-[500] text-[#FFEC87]">{{
          gameStore.gameOrderTotalSummary?.amount
        }}</span>
      </div>
      <div class="flex w-[100px] flex-col items-end justify-center pl-[5px]">
        <span class="text-[11px] font-[500] text-white">
          {{ $t('gameOrders.potentialWin') }}
        </span>
        <span class="text-right font-roboto text-[12px] font-[500] text-white"
          >{{ summaryPotentialWin }}
        </span>
      </div>
      <div class="flex w-[100px] flex-col items-end justify-center">
        <span class="text-[11px] font-[500] text-white">{{ $t('gameOrders.return') }} </span>
        <span class="font-roboto text-[12px] font-[500] text-txt-plateB">
          {{ gameStore.gameOrderTotalSummary?.reward_amount }}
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
    <div class="max-h-[calc(100vh-200px)] w-full min-w-[555px] overflow-y-auto">
      <table class="w-full">
        <thead>
          <tr class="border-b-[3px] border-[#FFEC87] bg-[#646464] font-noto-sans-tc">
            <th class="text-left text-[12px] text-white"></th>
            <th class="w-[176px] py-[6px] text-left text-[12px] text-white">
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
            <tr class="border-b border-[#646464] bg-black/20" @click="handleRowClick(order.id)">
              <td class="min-w-[24px] py-[8px] text-center text-bw-300">
                {{ index + 1 }}
              </td>
              <td class="min-w-[176px] px-[5px] py-[8px]">
                <div class="flex items-center justify-between">
                  <div class="font-roboto font-bold">
                    {{ order.id?.slice(0, 10) }}
                  </div>
                  <span
                    class="ml-[10px] font-roboto text-[11px] font-normal leading-[18px] text-wave-red"
                  >
                    {{ getOrderStatusText(order.status as SpanStatus) }}
                  </span>
                </div>
                <div class="flex items-center justify-between">
                  <div class="text-[#FFEC87]">{{ order.amount }}</div>
                  <div class="text-right text-bw-100">
                    {{ order.balance_after_created ?? '-' }}
                  </div>
                </div>
              </td>

              <td>
                <div class="pt-[18px] text-right text-bw-100">
                  {{ getOrderBetResultObject(order).potentialWin ?? '-' }}
                </div>
              </td>
              <td>
                <div class="pt-[18px] text-right text-txt-plateB">
                  {{ getOrderBetResultObject(order).returnAmount ?? '-' }}
                </div>
              </td>
              <td class="pr-[5px]">
                <div class="min-w-[100px] pt-[18px] text-right text-txt-plateB">
                  {{ getOrderBetResultObject(order).result ?? '-' }}
                </div>
              </td>
            </tr>

            <!-- 展開的詳細資訊行 -->

            <tr v-show="activeRowId === order?.id">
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

                    <div class="text-bw-100">
                      <div class="flex justify-start">
                        {{ getPlayTypeText(order) }}
                      </div>
                      <div class="inline-grid w-full grid-cols-3 py-[5px]">
                        <div
                          v-for="(slip, slipIndex) in order.slips"
                          :key="slipIndex"
                          class="flex items-center"
                        >
                          <div class="whitespace-nowrap font-roboto text-[12px] font-semibold">
                            <span class="text-txt-plateB">
                              {{ getSlipBallText(slip) }}
                            </span>
                            @
                            <span class="text-wave-red">
                              {{
                                slip.reward_rate
                                  ? toFixedWithoutTrailingZero(slip.reward_rate, 2)
                                  : '-'
                              }}
                            </span>
                            <span class="text-white"> ${{ slip.amount }}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="pt-[5px] font-[700] text-[#E4D37B]">
                      {{
                        $t('gameOrders.totalBetsCount', {
                          count: order.slips.length,
                        })
                      }}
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
