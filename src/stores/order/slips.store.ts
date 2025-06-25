import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import { ErrorCode, type SocketResponseData, type Pagination, type Slip } from '@/types'
import { useSocketStore } from '@/stores'

export const useSlipsStore = defineStore('slips', () => {
  const socketStore = useSocketStore()

  const orderSlips = ref<Slip[]>()
  const pagination = ref<Pagination>({
    size: 10,
    index: 1,
    total: 0,
  })

  const updateOrderSlips = (slips: Slip[], newPagination: Pagination) => {
    orderSlips.value = slips
    pagination.value = newPagination
  }

  const getOrderSlipsFromWs = ({
    orderId,
    page = 1,
    size = 10,
  }: {
    orderId?: string
    page?: number
    size?: number
  }) => {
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
          size,
        },
      },
    })
  }

  const bindEvents = () => {
    // WS: 01.10
    socketStore.on(
      'RSP.GET.user.order.slips',
      (
        data: SocketResponseData<{
          slips: Slip[]
          page: Pagination
        }>,
      ) => {
        if (data.err === ErrorCode.success) {
          updateOrderSlips(data.msg.slips, data.msg.page)
          console.log('data', data.msg)
        }
      },
    )
  }

  return {
    orderSlips: computed(() => orderSlips.value),
    getOrderSlipsFromWs,
    bindEvents,
    pagination,
  }
})
