/**
 * Separate types/interfaces into different files after types grow too complex
 */
export interface BaseResponse<T> {
  err: number
  msg: T
}

export interface UserCredentials {
  username: string
  password: string
}
