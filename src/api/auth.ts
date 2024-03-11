import { request } from '@/helpers/request'

type AuthInfo = {
  token: string
  uid: string
}

// FIXME: Dev phase placeholder
export const authenticate = async () => {
  return (await request.post<AuthInfo>('/login')).data
}
