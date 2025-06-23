import { ref } from 'vue'
import { useSocketStore } from '@/stores'
import { type Order, type OrderDataType, type OrderDetailSlip } from '@/types'

export const useOrderSlips = () => {
  const socketStore = useSocketStore()

  const currentOrder = ref<Order<OrderDataType<any>>>()

  const orderSlips = ref<OrderDetailSlip[]>()

  const currentPage = ref(1)

  const total = ref(1)

  const getOrderSlipsFromWs = ({
    order: _order,
    page = 1,
  }: {
    order: Order<OrderDataType<any>>
    page?: number
  }) => {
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
          page,
          size: 10,
        },
      },
    })
  }

  const clearOrderSlips = () => {
    currentOrder.value = undefined
    orderSlips.value = undefined
    currentPage.value = 1
  }

  return {
    currentOrder,
    orderSlips,
    currentPage,
    total,
    clearOrderSlips,
    getOrderSlipsFromWs,
  }
}
