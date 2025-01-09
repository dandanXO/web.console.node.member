<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'

import { SpanStatus, type Order } from '@/types'
import { useI18n } from 'vue-i18n'
import { useGameStore, useSocketStore } from '@/stores'

const gameStore = useGameStore()
const socketStore = useSocketStore()
const { t } = useI18n()

const activeRowId = ref<string | undefined>(undefined)
const orders = ref<Order[]>([])
const currentPage = ref(1)
const pageSize = 20
const hasMore = ref(true)
const isLoading = ref(false)
const loadingTarget = ref<HTMLDivElement | null>(null)

const observer = new IntersectionObserver(
  (entries) => {
    const target = entries[0]
    if (target.isIntersecting && hasMore.value && !isLoading.value) {
      loadNextPage()
    }
  },
  {
    threshold: 0.1,
    rootMargin: '100px',
  },
)

const loadNextPage = async () => {
  if (!gameStore.currentGameId || !gameStore.currentGameInfo?.span?.id) return

  isLoading.value = true

  try {
    socketStore.emit({
      action: 'REQ.GET.game.span.orders',
      data: {
        route: {
          game_id: gameStore.currentGameId,
          span_id: gameStore.currentGameInfo.span.id,
        },
        query: {
          page: currentPage.value,
          size: pageSize,
        },
      },
    })
  } finally {
    isLoading.value = false
  }
}

const bindEvents = () => {
  socketStore.on('RSP.GET.game.span.orders', (data) => {
    if (data.err === 0 && data.msg?.orders) {
      if (currentPage.value === 1) {
        orders.value = data.msg.orders
      } else {
        orders.value = [...orders.value, ...data.msg.orders]
      }

      // 检查是否还有更多数据
      if (data.msg.orders.length < pageSize) {
        hasMore.value = false
      } else {
        currentPage.value++
      }
    }
  })
}

watch(currentPage, () => {
  loadNextPage()
})

onMounted(() => {
  bindEvents()

  loadNextPage()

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

const parseOrderData = (data: string | undefined) => {
  return JSON.parse(data ?? 'null')
}

const getOrderStatusText = (status: number) => {
  switch (status) {
    case SpanStatus.created:
      return t('gameOrders.unsettled')
    case SpanStatus.closedAndRedeemed:
      return t('gameOrders.settled')
    default:
      return ''
  }
}
</script>

<template>
  <div class="overflow-x-auto px-[5px] py-[10px]">
    <div class="inline-block rounded-[8px] border border-[rgb(100,100,100)] bg-bw-800">
      <div class="flex items-center justify-start bg-black/20 pb-[7px] pl-[8px] pt-[10px]">
        <span class="font-noto-sans-tc text-[12px] text-white">合計</span>
      </div>
      <div class="flex items-center justify-between bg-black/20 px-[8px] pb-[11px]">
        <div class="flex flex-1 items-center justify-start">
          <span class="pr-[5px] text-[11px] font-[500] text-white"
            >{{ $t('gameOrders.betAmount') }}
          </span>
          <span class="font-roboto text-[12px] font-[500] text-[#FFEC87]">1000</span>
        </div>
        <div class="flex flex-1 items-center justify-center">
          <span class="pr-[5px] text-[11px] font-[500] text-white"
            >{{ $t('gameOrders.potentialWin') }}
          </span>
          <span class="font-roboto text-[12px] font-[500] text-white">1000</span>
        </div>
        <div class="flex flex-1 items-center justify-end">
          <span class="pr-[5px] text-[11px] font-[500] text-white"
            >{{ $t('gameOrders.return') }}
          </span>
          <span class="font-roboto text-[12px] font-[500] text-txt-plateB">0.00</span>
        </div>
        <div class="flex flex-1 items-center justify-end">
          <span class="pr-[5px] text-[11px] font-[500] text-white"
            >{{ $t('gameOrders.result') }}
          </span>
          <span class="font-roboto text-[12px] font-[500] text-txt-plateB">0.00</span>
        </div>
      </div>
      <!-- 投注列表 -->
      <div class="max-h-[calc(100vh-200px)] overflow-y-auto">
        <table class="w-full">
          <thead>
            <tr class="sticky top-0 z-10 border-b border-[#FFEC87] bg-[#646464] font-noto-sans-tc">
              <th class="text-left text-[12px] text-white"></th>
              <th class="w-[176px] py-[6px] text-left text-[12px] text-white">
                <div class="flex justify-between px-[5px]">
                  <span>{{ $t('gameOrders.betAmount') }}</span>
                  <span>{{ $t('gameOrders.balanceAfterBet') }}</span>
                </div>
              </th>
              <th class="min-w-[96px] px-[5px] text-right text-[12px] text-white">
                {{ $t('gameOrders.potentialWin') }}
              </th>
              <th class="min-w-[96px] px-[5px] text-right text-[12px] text-white">
                {{ $t('gameOrders.return') }}
              </th>
              <th class="min-w-[96px] px-[5px] text-right text-[12px] text-white">
                {{ $t('gameOrders.result') }}
              </th>
            </tr>
          </thead>

          <tbody class="bg-[#494949] font-roboto text-[12px] text-white">
            <template v-for="(order, index) in orders" :key="order.id">
              <tr
                :class="{ 'bg-[#202020]': order.id === activeRowId }"
                class="border-b border-[#646464] bg-black/20"
                @click="handleRowClick(order.id)"
              >
                <td class="min-w-[24px] py-[8px] text-center text-bw-300">
                  {{ index + 1 }}
                </td>
                <td class="min-w-[176px] px-[5px] py-[8px]">
                  <div class="flex items-center">
                    <div class="font-roboto font-bold">
                      {{ order.id?.slice(0, 10) }}
                      <span
                        class="ml-[10px] font-roboto text-[11px] font-normal leading-[18px] text-wave-red"
                      >
                        {{ getOrderStatusText(order.status as SpanStatus) }}
                      </span>
                    </div>
                  </div>
                  <div class="flex items-center justify-between">
                    <div class="text-[#FFEC87]">{{ order.amount }}</div>
                    <div class="text-right text-bw-100">
                      {{ order.balance_after_created }}
                    </div>
                  </div>
                </td>

                <td>
                  <div class="pt-[18px] text-right text-bw-100">100000000.00</div>
                </td>
                <td>
                  <div class="pt-[18px] text-right text-txt-plateB">1234567890.00</div>
                </td>
                <td class="pr-[5px]">
                  <div class="min-w-[100px] pt-[18px] text-right text-txt-plateB">
                    1234567890.00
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
                          {{ $t(`games.${parseOrderData(order.data)?.game_id || 'LOTTOSIX'}`) }}
                          <span class="font-roboto font-[700] text-[#FFF7CD]">
                            {{ parseOrderData(order.data)?.span_id || 'LH20241224' }}
                            {{ $t('gameOrders.period') }}
                          </span>
                        </div>
                        <div class="font-roboto text-[11px] text-bw-300">08-26 14:26:46</div>
                      </div>

                      <div class="text-bw-100">
                        <div class="flex justify-start">
                          {{ $t(`play.${parseOrderData(order.data)[0]?.play_id}`) }}
                        </div>
                        <div class="inline-grid w-full grid-cols-3 py-[5px]">
                          <div
                            v-for="(slip, slipIndex) in parseOrderData(order.data)"
                            :key="slipIndex"
                            class="flex items-center"
                          >
                            <div class="whitespace-nowrap font-roboto text-[12px] font-semibold">
                              <span class="text-txt-plateB">{{
                                slip.play_id === 'QIUSE'
                                  ? $t(`qiuse.${slip.data?.target}`)
                                  : slip.data?.number
                              }}</span>
                              @
                              <span class="text-wave-red">{{
                                slip.play_id === 'QIUSE'
                                  ? $t(`qiuse.${slip.data?.symbol}`)
                                  : slip.data?.odds || ''
                              }}</span>
                              <span class="text-white"> ${{ slip.data?.amount }}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div class="pt-[5px] font-[700] text-[#E4D37B]">
                        {{
                          $t('gameOrders.totalBetsCount', {
                            count: parseOrderData(order.data)?.length,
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
      </div>
    </div>
  </div>
</template>
