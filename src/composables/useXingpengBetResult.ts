import { computed, ref, type Ref } from 'vue'
import BigNumber from 'bignumber.js'
import {
  BetResultOrderStatus,
  type XingpengBetReqMsg,
  type XingpengPlayId,
  type XingpengRspOrder,
} from '@/types'

export const useXingpengBetResult = (reqMsg: Ref<XingpengBetReqMsg | undefined>) => {
  const playInOrders: string[] = [
    'XINGPENG2_LIANPENG',
    'XINGPENG3_LIANPENG',
    'XINGPENG4_LIANPENG',
    'XINGPENG5_LIANPENG',
    'XINGPENG2_ZHUPENG',
    'XINGPENG3_ZHUPENG',
    'XINGPENG4_ZHUPENG',
    'XINGPENG5_ZHUPENG',
    'XINGPENG3_LIANZHUPENG',
    'XINGPENG4_SHUANGLIANPENG',
  ] satisfies XingpengPlayId[]

  const rspOrders = ref<XingpengRspOrder[]>([])

  const reqOrders = computed(() => reqMsg.value?.data.orders ?? [])

  /** 按照預定順序排列下注玩法 */
  const sortedPlayIds = computed(() =>
    reqOrders.value
      .slice()
      .sort((a, b) => playInOrders.indexOf(a.play_id!) - playInOrders.indexOf(b.play_id!))
      .map((order) => order.play_id),
  )

  const sets = computed(() => {
    // 直接取一筆 order 的 sets 當作選球組合(因為是同一個 REQ)
    return reqOrders.value[0]?.slips?.[0].data.sets ?? []
  })

  const totalAmount = computed(() => {
    return BigNumber.sum(...rspOrders.value.map((order) => order.amount))
  })

  const resultOrders = computed(() => {
    const orders = sortedPlayIds.value.map((playId) => {
      // 每個星碰玩法應只有一個 order
      const order = rspOrders.value.find((order) => order.play_id === playId)
      if (!order)
        // 等待回應
        return {
          playId,
          status: BetResultOrderStatus.pending,
        }

      const isSuccess = order.slips[0] && order.slips.every((slip) => !slip.error)
      if (!isSuccess)
        // 錯誤 order
        return {
          playId,
          status: BetResultOrderStatus.error,
          errorCode: order.slips[0].error?.code,
        }

      // 成功 order
      return {
        playId,
        status: BetResultOrderStatus.success,
        // 每個 slip 下注金額應相同，直接取第一筆
        amountPerPeng: order.slips[0].amount,
        // 每個 slip 都有自己的碰數
        totalCount: order.slips.reduce((total, slip) => total + slip.count, 0),
        // 直接取下注金額
        totalAmount: order.amount,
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
    sets,
    totalAmount,
    resultOrders,
    isAbleToBet,
  }
}
