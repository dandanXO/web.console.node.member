import type { GameInfo } from '../game'
import type { SpanInfo } from '../span'

export interface OrderDetail {
  id: string
  game_id: string
  game?: GameInfo
  span_id: string
  span?: SpanInfo
  data: {
    // Todo: 使用更明確的 Slip type
    slips: any[]
    game_id: string
    span_id: string
    play_id: string
  }
  amount: string
  retain_amount: string
  rebate_amount: string
  reward_amount: string
  refund_amount: string
  status: number
  created_at: string
}
