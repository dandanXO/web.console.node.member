import type { ReqOrder, ReqSlip, RspOrder, RspSlip } from './common'

export type XingpengRspSlipData = {
  data: {
    sets: string[][]
    amount: string
  }
}

export type XingpengRspSlip = RspSlip<XingpengRspSlipData>

export type XingpengReqSlip = ReqSlip<{
  sets: string[][]
  amount: string
}>

export type XingpengReqOrder = ReqOrder<XingpengReqSlip>

export type XingpengRspOrder = RspOrder<XingpengRspSlip, XingpengReqOrder>
