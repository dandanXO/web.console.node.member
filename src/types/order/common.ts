/** 回傳注單 */
export interface RspSlip<D = any> {
  id: string
  user_id: string
  user_category: number
  user_kind: number
  user_cf: string
  user_ct: string
  user_cg: string
  order_id: string
  game_id: string
  span_id: string
  play_id: string
  /** 回傳注單資料 */
  data: D
  count: number
  amount: string
  retain_rate: string
  retain_amount: string
  rebate_rate: string
  rebate_amount: string
  reward_rate: string
  reward_amount: string
  remain_amount: string
}

/** 請求注單 */
export interface ReqOrderSlip<D = any> {
  /** 請求注單資料 */
  data: D
}

/** 請求訂單 */
export interface ReqOrder<S extends ReqOrderSlip = ReqOrderSlip> {
  /** 請求注單 */
  slips: S[]
  game_id: string
  span_id: string
  play_id: string
}

/** 回傳訂單 */
export interface RspOrder<S extends RspSlip = RspSlip, D extends ReqOrder = ReqOrder> {
  id: string
  user_id: string
  game_id: string
  span_id: string
  play_id: string
  /** 回傳注單 */
  slips: S[]
  /** 請求訂單 */
  data: D
  amount: string
  retain_amount: string
  rebate_amount: string
  remain_amount: string
}
