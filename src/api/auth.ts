import { request } from '@/helpers/request'
import { type BaseResponse, type UserCredentials, type UserInfo } from '@/types'

interface AuthRequest {
  user: UserCredentials
  agent: string
}

interface AuthResponseMsg {
  user: UserInfo
  token: string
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
