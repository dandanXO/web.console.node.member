import { ref } from 'vue'
import { useSocketStore } from '@/stores'
import { ErrorCode, type SocketResponseData, type Pagination, type OrderDetailSlip } from '@/types'

export const useOrderSlips = () => {
  const socketStore = useSocketStore()

  const orderSlips = ref<OrderDetailSlip[]>()

  const pagination = ref<Pagination>({
    size: 10,
    index: 1,
    total: 0,
  })

  const updateOrderSlips = (slips: OrderDetailSlip[], newPagination: Pagination) => {
    orderSlips.value = slips
    pagination.value = newPagination
  }

  const getOrderSlipsFromWs = ({ orderId, page = 1 }: { orderId: string; page?: number }) => {
    clearOrderSlips()

    // WS: 01.10
    socketStore.emit({
      action: 'REQ.GET.user.order.slips',
      data: {
        route: {
          user_id: 'me',
          order_id: orderId,
        },
        query: {
          page,
          size: 10,
        },
      },
    })
  }

  const clearOrderSlips = () => {
    orderSlips.value = undefined
    pagination.value = {
      size: 10,
      index: 1,
      total: 0,
    }
  }

  const bindEvents = () => {
    // WS: 01.10
    socketStore.on(
      'RSP.GET.user.order.slips',
      (
        data: SocketResponseData<{
          slips: OrderDetailSlip[]
          page: Pagination
        }>,
      ) => {
        if (data.err === ErrorCode.success) {
          updateOrderSlips(data.msg.slips, data.msg.page)
        }
      },
    )
  }

  return {
    orderSlips,
    pagination,
    clearOrderSlips,
    getOrderSlipsFromWs,
    bindEvents,
  }
}
