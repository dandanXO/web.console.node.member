import BigNumber from 'bignumber.js'
import type { OrderDetailSlip } from '@/types'

export const getSlipPotentialWin = (
  slip: Pick<OrderDetailSlip, 'expect_reward_amount_2' | 'remain_amount'>,
) => {
  const potentialWin = new BigNumber(slip.expect_reward_amount_2).minus(slip.remain_amount)
  if (potentialWin.isNaN()) return '-'
  return potentialWin.toNumber().toLocaleString('en', { maximumFractionDigits: 2 })
}
