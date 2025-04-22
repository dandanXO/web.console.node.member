import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useSocketStore } from '../socket/socket.store'
import {
  ErrorCode,
  type Order,
  type OrderDataType,
  type OrderDetailSlip,
  type SocketResponseData,
} from '@/types'

export const useOrderStore = defineStore('order', () => {
  const socketStore = useSocketStore()

  const currentOrder = ref<Order<OrderDataType<any>>>()

  const currentOrderSlips = ref<OrderDetailSlip[]>()

  const getOrderSlipsFromWs = ({ order }: { order: Order<OrderDataType<any>> }) => {
    console.log(order)
    currentOrder.value = order

    // WS: 01.10
    socketStore.emit({
      action: 'REQ.GET.user.order.slips',
      data: {
        route: {
          user_id: 'me',
          order_id: order.id,
        },
        query: {
          page: 1,
          size: 10,
        },
      },
    })
  }

  const clearOrderSlips = () => {
    currentOrder.value = undefined
    currentOrderSlips.value = undefined
  }

  // WS: 01.03
  socketStore.on(
    'RSP.GET.user.order.slips',
    (data: SocketResponseData<{ slips: OrderDetailSlip[] }>) => {
      if (data.err === ErrorCode.success) {
        currentOrderSlips.value = data.msg.slips
      }
    },
  )

  return {
    currentOrder,
    currentOrderSlips,
    clearOrderSlips,
    getOrderSlipsFromWs,
  }
})
