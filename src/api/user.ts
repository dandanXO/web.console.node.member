import { http } from '@/helpers/http'

type UserInfo = {
  id: string
  name: string
}

// FIXME: Dev phase placeholder
export const fetchUserInfo = async () => {
  return (await http.get<UserInfo>('/user')).data
}
