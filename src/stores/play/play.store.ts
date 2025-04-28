import { readonly, ref, watch } from 'vue'
import { defineStore } from 'pinia'

import {
  ErrorCode,
  type Step,
  type GameTypeId,
  type MainPlayType,
  type DuoxuanPlayType,
  type SocketResponseData,
} from '@/types'
import { useGameStore, useSocketStore, useDuoxuanPlayStore, useAppStore } from '@/stores'

export const usePlayStore = defineStore('play', () => {
  const socketStore = useSocketStore()
  const gameStore = useGameStore()
  const duoxuanPlayStore = useDuoxuanPlayStore()
  const appStore = useAppStore()

  // 主玩法 ID（對應 PlayNav 第一層的 id）
  const currentMainPlayId = ref<MainPlayType>(appStore.getDefaultPlayId())
  const isEventsBinded = ref(false)
  const currentStepData = ref<Step>()

  const getGameStepOfPlay = ({
    gameId,
    playId,
  }: {
    gameId: GameTypeId
    playId: MainPlayType | DuoxuanPlayType
  }) => {
    // WS: 04.02
    socketStore.emit({
      action: 'REQ.GET.game.step.play',
      data: {
        route: {
          game_id: gameId,
          play_id: playId,
        },
      },
    })
  }

  const updateMainPlayId = (id: MainPlayType) => {
    currentMainPlayId.value = id
  }

  const resetPlayId = () => {
    updateMainPlayId(appStore.getDefaultPlayId())
  }

  const bindEvents = () => {
    isEventsBinded.value = true

    // WS: 04.02
    socketStore.on('RSP.GET.game.step.play', (data: SocketResponseData<{ step: Step }>) => {
      if (data.err === ErrorCode.success) {
        currentStepData.value = data.msg.step
      }
    })

    // WS: 04.02
    socketStore.on('PUSH.game.step.play', (data: SocketResponseData<{ step: Step }>) => {
      // 只接收當前 game_id & play_id 的 PUSH 訊號
      if (
        data.err === ErrorCode.success &&
        data.msg.step.game_id === gameStore.currentGameId &&
        data.msg.step.play_id === currentMainPlayId.value
      ) {
        currentStepData.value = data.msg.step
      }
    })
  }

  // TODO: 需要有一個聚合的 playId source of truth, 不需要同時監控 currentPlayId & currentDuoxuanId
  // 每當切換遊戲 (Game) 或 玩法 (Play) 時，更新當前玩法之盤面 (Step)
  watch(
    [
      isEventsBinded,
      currentPlayId,
      () => gameStore.currentGameId,
      () => duoxuanPlayStore.currentDuoxuanId,
    ],
    ([newEventBinded, newPlayId, newGameId, newDuoxuanId]) => {
      if (!newEventBinded || !newGameId || !newPlayId) return

      if (newPlayId === 'DUOXUANBUZHONG_FUXUAN' && newDuoxuanId) {
        getGameStepOfPlay({ gameId: newGameId, playId: newDuoxuanId })
      } else {
        getGameStepOfPlay({ gameId: newGameId, playId: newPlayId })
      }
    },
  )

  watch(currentMainPlayId, () => {
    gameStore.resetSymbolPickers()
  })

  return {
    currentMainPlayId: readonly(currentMainPlayId),
    currentStepData,
    updateMainPlayId,
    resetPlayId,
    bindEvents,
  }
})
