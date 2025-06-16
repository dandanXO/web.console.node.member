import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import {
  ErrorCode,
  type GameResult,
  type Pagination,
  type SocketResponseData,
  type GameTypeId,
} from '@/types'
import { DEFAULT_GAME_RESULT } from '@/utils/constants'
import { useSocketStore } from '@/stores'

export const useSpanStore = defineStore('span', () => {
  const socketStore = useSocketStore()

  // 遊戲開獎結果
  const gameResults = ref<GameResult[]>([])
  const gameResultPageInfo = ref<Pagination>()

  const updateGameResults = ({
    results,
    pageInfo,
  }: {
    results: GameResult[]
    pageInfo: Pagination
  }) => {
    gameResults.value = results.map((data) => {
      return {
        ...data,
        result: {
          ...DEFAULT_GAME_RESULT,
          ...data.result,
        },
      }
    })

    gameResultPageInfo.value = pageInfo
  }

  const getGameResultsFromWs = ({
    page = 1,
    size = 20,
    gameId,
    spanCode,
  }: {
    page?: number
    size?: number
    gameId: GameTypeId
    spanCode?: string
  }) => {
    const query: {
      page: number
      size: number
      span_code?: string
    } = {
      page,
      size,
    }
    if (spanCode) {
      query.span_code = spanCode
    }

    // WS: 03.01
    socketStore.emit({
      action: 'REQ.GET.game.spans',
      data: {
        route: {
          game_id: gameId,
        },
        query,
      },
    })
  }

  const bindEvents = () => {
    // WS: 03.01
    socketStore.on(
      'RSP.GET.game.spans',
      (data: SocketResponseData<{ spans: GameResult[]; page: Pagination }>) => {
        if (data.err === ErrorCode.success) {
          updateGameResults({
            results: data.msg.spans,
            pageInfo: data.msg.page,
          })
        }
      },
    )
  }

  return {
    gameResults: computed(() => gameResults.value),
    gameResultPageInfo,
    getGameResultsFromWs,
    bindEvents,
  }
})
