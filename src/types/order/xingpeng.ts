import type { SocketRequestMsg, SocketResponseData } from '../api'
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

export type XingpengBetReqMsg = SocketRequestMsg<{ test: boolean; orders: XingpengReqOrder[] }>

export type XingpengRspOrder = RspOrder<XingpengRspSlip, XingpengReqOrder>

export type XingpengBetRspData = SocketResponseData<{ test: boolean; orders: XingpengRspOrder[] }>
