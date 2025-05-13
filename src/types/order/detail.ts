import type { RspSlipBase } from './common'

export interface OrderDetailSlip<D = any> extends RspSlipBase {
  data: D
  refund_amount: string
  expect_reward_rate_1: string
  expect_reward_rate_2: string
  expect_reward_amount_1: string
  expect_reward_amount_2: string
  status: number
  created_at: string
}
