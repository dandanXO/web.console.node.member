import { ref } from 'vue'
import { useSocketStore } from '@/stores'
import { type Order, type OrderDataType, type OrderDetailSlip } from '@/types'

export const useOrderSlips = () => {
  const socketStore = useSocketStore()

  const currentOrder = ref<Order<OrderDataType<any>>>()

  const orderSlips = ref<OrderDetailSlip[]>()

  const getOrderSlipsFromWs = ({ order: _order }: { order: Order<OrderDataType<any>> }) => {
    currentOrder.value = _order

    // WS: 01.10
    socketStore.emit({
      action: 'REQ.GET.user.order.slips',
      data: {
        route: {
          user_id: 'me',
          order_id: _order.id,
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
    orderSlips.value = undefined
  }

  return {
    currentOrder,
    orderSlips,
    clearOrderSlips,
    getOrderSlipsFromWs,
  }
}
