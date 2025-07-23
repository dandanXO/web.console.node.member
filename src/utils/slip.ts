import BigNumber from 'bignumber.js'
import type { OrderDetailSlip } from '@/types'

export const getSlipPotentialWin = (
  slip: Pick<OrderDetailSlip, 'expect_reward_amount_2' | 'remain_amount'>,
) => {
  const potentialWin = new BigNumber(slip.expect_reward_amount_2).minus(slip.remain_amount)
  if (potentialWin.isNaN()) return '-'
  return potentialWin.toNumber().toLocaleString('en', { maximumFractionDigits: 0 })
}

export const getSlipResult = (slip: Pick<OrderDetailSlip, 'refund_amount' | 'remain_amount'>) => {
  const result = new BigNumber(slip.refund_amount).minus(slip.remain_amount)
  if (result.isNaN()) return '-'
  return result.toNumber().toLocaleString('en', { maximumFractionDigits: 0 })
}
