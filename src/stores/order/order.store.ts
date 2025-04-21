import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useSocketStore } from '../socket/socket.store'
import { ErrorCode, type Order, type Slip, type SocketResponseData } from '@/types'

export const useOrderStore = defineStore('order', () => {
  const socketStore = useSocketStore()

  const orderDetail = ref<
    Order<{
      game_id: string
      play_id: string
      span_id: string
      slips: { data: Slip[] }
    }>
  >()

  const getOrderDetailFromWs = ({ orderId }: { orderId: string }) => {
    // WS: 01.03
    socketStore.emit({
      action: 'REQ.GET.user.order',
      data: {
        route: {
          user_id: 'me',
          order_id: orderId,
        },
        query: {
          // option_values: game|span|slips|game_id|span_id|result|amount|retain_amount|rebate_amount|reward_amount|refund_amount|redeem_started_at|redeem_started_by|redeem_stopped_at|redeem_stopped_by|created_at|created_by
          fields:
            'game|span|slips|game_id|span_id|result|amount|retain_amount|rebate_amount|reward_amount|refund_amount|redeem_started_at|redeem_started_by|redeem_stopped_at|redeem_stopped_by|created_at|created_by',
        },
      },
    })
  }

  // WS: 01.03
  socketStore.on(
    'RSP.GET.user.order',
    (
      data: SocketResponseData<{
        order: Order<{
          game_id: string
          play_id: string
          span_id: string
          slips: { data: Slip[] }
        }>
      }>,
    ) => {
      if (data.err === ErrorCode.success) {
        orderDetail.value = data.msg.order
      }
    },
  )

  return {
    orderDetail,
    getOrderDetailFromWs,
  }
})
