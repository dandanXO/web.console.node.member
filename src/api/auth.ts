import { request } from '@/helpers/request'
import { type BaseResponse } from './types'

interface Credentials {
  username: string
  password: string
}

interface AuthRequest {
  user: Credentials
  agent: string
}

interface AuthResponseMsg {
  id: string
}

type AuthResponse = BaseResponse<AuthResponseMsg>

// 01.01 用戶驗證
export const authenticate = async ({ user, agent }: AuthRequest) => {
  return (
    await request.post<AuthRequest, AuthResponse>('/api/v1/authenticate', {
      user,
      agent,
    })
  ).data
}
