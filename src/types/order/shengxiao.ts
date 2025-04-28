import type { SocketRequestMsg, SocketResponseData } from '../api'
import type { ReqOrder, ReqSlip, RspOrder, RspSlip } from './common'

export type ShengxiaoRspSlipData = {
  data: {
    set: string[]
    amount: string
  }
}

export type ShengxiaoRspSlip = RspSlip<ShengxiaoRspSlipData>

export type ShengxiaoReqSlip = ReqSlip<{
  set: string[]
  amount: string
}>

export type ShengxiaoReqOrder = ReqOrder<ShengxiaoReqSlip>

export type ShengxiaoBetReqMsg = SocketRequestMsg<{ test: boolean; orders: ShengxiaoReqOrder[] }>

export type ShengxiaoRspOrder = RspOrder<ShengxiaoRspSlip, ShengxiaoReqOrder>

export type ShengxiaoBetRspData = SocketResponseData<{ test: boolean; orders: ShengxiaoRspOrder[] }>
