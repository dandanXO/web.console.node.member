import { http } from '@/helpers/http'
import type { BaseResponse, SpanInfo } from '@/types'

interface GameInfoResponseMsg {
  game: {
    id: string
    gametype_id: string
    name: string
    span: SpanInfo
  }
}

type GameInfoResponse = BaseResponse<GameInfoResponseMsg>

// 02.04 取得遊戲
export const getGameInfo = async (gameId: string) => {
  return (await http.get<GameInfoResponse>(`/api/v1/game/${gameId}`)).data
}
