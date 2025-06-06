import BigNumber from 'bignumber.js'
import type { PlayControlRetainOption, PlayControlRewardOption } from '@/types'
import { TOLERANCE_CHANGE } from './constants'

export const getValidRateChangeBn = (item?: PlayControlRetainOption | PlayControlRewardOption) => {
  if (!item) return new BigNumber(0)
  const change0Num = new BigNumber(item.change0 || 0)
  const change1Num = new BigNumber(item.change1 || 0)
  const changeBn = change0Num.plus(change1Num)
  const isValidDiff = changeBn.abs().gte(TOLERANCE_CHANGE)
  return isValidDiff ? changeBn : new BigNumber(0)
}
