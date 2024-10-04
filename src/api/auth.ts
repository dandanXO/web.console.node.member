import { http } from '@/helpers/http'
import type { BaseResponse, UserCredentials, UserInfo } from '@/types'

interface AuthRequest {
  user: UserCredentials
  agent: string
}

interface AuthResponseMsg {
  user: UserInfo
  token: string
}

interface UserInfoResponseMsg {
  user: UserInfo
}

type AuthResponse = BaseResponse<AuthResponseMsg>
type UserInfoResponse = BaseResponse<UserInfoResponseMsg>

// 01.01 用戶驗證
export const authenticate = async ({ user, agent }: AuthRequest) => {
  return (
    await http.post<AuthRequest, AuthResponse>('/api/v1/authenticate', {
      user,
      agent,
    })
  ).data
}

// 01.02 取得用戶資料
export const getUserInfo = async () => {
  return (await http.get<UserInfoResponse>('/api/v1/user/me')).data
}
