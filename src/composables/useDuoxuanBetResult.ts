import BigNumber from 'bignumber.js'
import { computed, ref, type Ref } from 'vue'
import {
  BetResultOrderStatus,
  type DuoxuanBetReqMsg,
  type DuoxuanReqSlip,
  type DuoxuanRspOrder,
  type DuoxuanRspSlip,
} from '@/types'

export const useDuoxuanBetResult = (reqMsg: Ref<DuoxuanBetReqMsg | undefined>) => {
  const rspOrders = ref<DuoxuanRspOrder[]>([])

  const reqOrders = computed(() => reqMsg.value?.data.orders ?? [])

  const set = computed(() => {
    // 直接取一筆 order 的 sets 當作選球組合(因為是同一個 REQ)
    return reqOrders.value[0]?.slips?.[0].data.set ?? []
  })

  const totalAmount = computed(() => {
    return BigNumber.sum(...rspOrders.value.map((order) => order.amount))
  })

  const isSameSlip = (reqSlip: DuoxuanReqSlip, rspSlip: DuoxuanRspSlip) => {
    // 因為下注請求送出的 set 順序是跟下注回傳的 set 順序是一樣的
    // 這裡直接用效率最快的字串比對
    return JSON.stringify(reqSlip.data.set) === JSON.stringify(rspSlip.data.data.set)
  }

  const resultOrders = computed(() => {
    const orders = reqOrders.value.map((reqOrder) => {
      const order = rspOrders.value.find((rspOrder) =>
        isSameSlip(reqOrder.slips[0], rspOrder.slips[0]),
      )

      if (!order)
        // 等待回應
        return {
          status: BetResultOrderStatus.pending,
          slips: reqOrder.slips.map((slip) => {
            return {
              set: slip.data.set,
              reward_rate: null,
            }
          }),
        }

      const isSuccess = order.slips[0] && order.slips.every((slip) => !slip.error)
      if (!isSuccess) {
        // 錯誤 order
        return {
          status: BetResultOrderStatus.error,
          errorCode: order.slips[0].error?.code,
        }
      }

      // 成功 order
      return {
        status: BetResultOrderStatus.success,
        // 每個 slip 下注金額應相同，直接取第一筆
        amountPerPeng: order.data.slips[0].data.amount,
        // 每個 slip 都有自己的碰數
        totalCount: order.slips.reduce((total, slip) => total + slip.count, 0),
        // 直接取下注金額
        totalAmount: order.amount,
        slips: order.slips.map((slip) => {
          return {
            set: slip.data.data.set,
            reward_rate: slip.reward_rate,
          }
        }),
      }
    })

    return orders
  })

  const isAbleToBet = computed(() => {
    return resultOrders.value.every((order) => order.status === BetResultOrderStatus.success)
  })

  return {
    reqOrders,
    rspOrders,
    set,
    totalAmount,
    resultOrders,
    isAbleToBet,
  }
}
