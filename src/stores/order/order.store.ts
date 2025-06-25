import { defineStore } from 'pinia'
import { computed, readonly, ref } from 'vue'

import {
  ErrorCode,
  type OrderStatus,
  type Order,
  type OrderDataType,
  type SocketResponseData,
  type Pagination,
  type GameOrderTotalSummary,
  type Slip,
  type GameTypeId,
} from '@/types'
import { useSocketStore } from '@/stores'

export const useOrderStore = defineStore('order', () => {
  const socketStore = useSocketStore()

  const gameOrders = ref<Order<OrderDataType>[]>()
  const gameOrderTotalSummary = ref<GameOrderTotalSummary>()
  const gameOrderPageInfo = ref<Pagination>()

  const updateGameOrders = ({
    orders,
    summary,
    pageInfo,
  }: {
    orders: Order<OrderDataType>[]
    summary: GameOrderTotalSummary
    pageInfo: Pagination
  }) => {
    gameOrders.value = orders
    gameOrderTotalSummary.value = summary
    gameOrderPageInfo.value = pageInfo
  }

  const getOrdersFromWs = ({
    page = 1,
    size = 1002,
    status,
    gameId,
    spanId,
  }: {
    page?: number
    size?: number
    status?: OrderStatus
    gameId?: GameTypeId
    spanId?: string
  }) => {
    // WS: 01.03
    socketStore.emit({
      action: 'REQ.GET.user.orders',
      data: {
        route: {
          user_id: 'me',
        },
        query: {
          game_id: gameId,
          span_id: spanId,
          page,
          size,
          status,
          claimed_at: '',
          created_at: '',
          fields:
            'game|span|slips|refund_amount|reward_amount|rebate_amount|remain_amount|expect_reward_amount_1|expect_reward_amount_2|balance_before_created|balance_after_created',
        },
      },
    })
  }

  const bindEvents = () => {
    // WS: 01.03
    socketStore.on(
      'RSP.GET.user.orders',
      (
        data: SocketResponseData<{
          orders: Order<{
            game_id: string
            play_id: string
            span_id: string
            slips: { data: Slip[] }
          }>[]
          total: GameOrderTotalSummary
          page: Pagination
        }>,
      ) => {
        if (data.err === ErrorCode.success) {
          updateGameOrders({
            orders: data.msg.orders,
            summary: data.msg.total,
            pageInfo: data.msg.page,
          })
        }
      },
    )
  }

  return {
    gameOrders: computed(() => gameOrders.value),
    gameOrderTotalSummary: readonly(gameOrderTotalSummary),
    gameOrderPageInfo: readonly(gameOrderPageInfo),
    getOrdersFromWs,
    bindEvents,
  }
})
