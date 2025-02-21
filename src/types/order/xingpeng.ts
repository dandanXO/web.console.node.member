import type { ReqOrder, ReqOrderSlip, RspOrder, RspSlip } from './common'

export type XingpengRspSlipData = {
  data: {
    sets: string[][]
    amount: string
  }
}

export type XingpengReqOrderSlip = ReqOrderSlip<{
  sets: string[][]
  amount: string
}>

export type XingpengRspOrder = RspOrder<
  RspSlip<XingpengRspSlipData>,
  ReqOrder<XingpengReqOrderSlip>
>
