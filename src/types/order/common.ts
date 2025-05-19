/** 回傳注單錯誤(not refined yet) */
export interface RspSlipError {
  code: number
  data: {
    number: string
    min: string
    max: string
    value: string
  }
}

export interface RspSlipBase {
  id: string
  order_id: string
  game_id: string
  span_id: string
  play_id: string
  user_id: string
  user_category: number
  user_cf: string
  user_ct: string
  user_cg: string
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

/** 回傳注單 */
export interface RspSlip<D = any, E extends RspSlipError = RspSlipError> extends RspSlipBase {
  user_kind: number
  /** 回傳注單資料 */
  data: D
  /** 回傳注單錯誤 */
  error?: E
}

/** 請求注單 */
export interface ReqSlip<D = any> {
  /** 請求注單資料 */
  data: D
}

/** 請求訂單 */
export interface ReqOrder<S extends ReqSlip = ReqSlip> {
  game_id: string
  span_id: string
  play_id: string
  /** 請求注單 */
  slips: S[]
}

/** 回傳訂單 */
export interface RspOrder<S extends RspSlip = RspSlip, D extends ReqOrder = ReqOrder> {
  id: string
  user_id: string
  game_id: string
  span_id: string
  play_id: string
  amount: string
  retain_amount: string
  rebate_amount: string
  remain_amount: string
  /** 請求訂單 */
  data: D
  /** 回傳注單 */
  slips: S[]
}
