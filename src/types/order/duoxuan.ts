import type { SocketRequestMsg, SocketResponseData } from '../api'
import type { ReqOrder, ReqSlip, RspOrder, RspSlip } from './common'

export type DuoxuanRspSlipData = {
  data: {
    sets: string[]
    amount: string
  }
}

export type DuoxuanRspSlip = RspSlip<DuoxuanRspSlipData>

export type DuoxuanReqSlip = ReqSlip<{
  sets: string[]
  amount: string
}>

export type DuoxuanReqOrder = ReqOrder<DuoxuanReqSlip>

export type DuoxuanBetReqMsg = SocketRequestMsg<{ test: boolean; orders: DuoxuanReqOrder[] }>

export type DuoxuanRspOrder = RspOrder<DuoxuanRspSlip, DuoxuanReqOrder>

export type DuoxuanBetRspData = SocketResponseData<{ test: boolean; orders: DuoxuanRspOrder[] }>
