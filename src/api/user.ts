import { request } from '@/helpers/request'

type UserInfo = {
  id: string
  name: string
}

// FIXME: Dev phase placeholder
export const fetchUserInfo = async () => {
  return (await request.get<UserInfo>('/user')).data
}
