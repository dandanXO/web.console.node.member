/**
 * Separate types/interfaces into different files after types grow too complex
 */
export interface ErrorMsg {
  code: number
  data: any
}

export enum ErrorCode {
  'success' = 0,
  'bet' = 100000,
  'site' = 1000,
}

export interface BaseResponse<T> {
  err: number
  msg: T & ErrorMsg
}

export type SocketRequestMsg<D = any> = {
  action: string
} & (D extends never ? {} : { data: D })

export interface SocketResponseData<T> {
  err: number
  msg: T & { code?: number }
  /** 是否為試算，true 為試算，false 反之 */
  test?: boolean
}

export interface SocketResponseMsg {
  action: string
  data: SocketResponseData<any>
}

export interface Pagination {
  size: number
  index: number
  total: number
}
