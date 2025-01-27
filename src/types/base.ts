/**
 * Separate types/interfaces into different files after types grow too complex
 */
export interface ErrorMsg {
  code: number
  data: any
}

export enum ErrorCode {
  'success' = 0,
  'bet' = 90000,
  'site' = 900,
}

export interface BaseResponse<T> {
  err: number
  msg: T & ErrorMsg
}

export interface SocketRequestMsg {
  action: string
  data?: any
}

export interface SocketResponseData<T> {
  err: number
  msg: T
}

export interface SocketResponseMsg {
  action: string
  data: SocketResponseData<any>
}
