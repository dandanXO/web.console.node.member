import { readonly, ref, watch, computed, type Ref, type ComputedRef } from 'vue'
import { defineStore } from 'pinia'

import {
  ErrorCode,
  type Step,
  type GameTypeId,
  type MainPlayType,
  type SocketResponseData,
  type DetailPlayType,
} from '@/types'
import { useGameStore, useSocketStore, useDuoxuanPlayStore, useAppStore } from '@/stores'

interface PlayStoreReturn {
  currentMainPlayId: Ref<MainPlayType>
  currentDetailPlayId: ComputedRef<DetailPlayType>
  currentStepData: Ref<Step | undefined>
  updateMainPlayId: (id: MainPlayType) => void
  resetPlayId: () => void
  bindEvents: () => void
  getGameStepOfPlay: ({ gameId, playId }: { gameId: GameTypeId; playId: DetailPlayType }) => void
}

export const usePlayStore = defineStore('play', (): PlayStoreReturn => {
  const socketStore = useSocketStore()
  const gameStore = useGameStore()
  const duoxuanPlayStore = useDuoxuanPlayStore()
  const appStore = useAppStore()

  // 主玩法 ID（對應 PlayNav 第一層的 id）
  const currentMainPlayId = ref<MainPlayType>(appStore.getDefaultPlayId())

  // WS 請求用的子玩法 ID（如星碰下有分為連碰or柱碰；若無子玩法之玩法，則同主玩法 ID）
  const currentDetailPlayId = computed<DetailPlayType>(() => {
    if (currentMainPlayId.value === 'DUOXUANZHONG_FUXUAN') {
      return duoxuanPlayStore.currentDuoxuanId
    }
    return currentMainPlayId.value
  })
  const isEventsBinded = ref(false)
  const currentStepData = ref<Step>()

  const getGameStepOfPlay = ({
    gameId,
    playId,
  }: {
    gameId: GameTypeId
    playId: DetailPlayType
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
        data.msg.step.play_id.includes(currentMainPlayId.value)
      ) {
        if (currentStepData.value) {
          const newPlayData = data.msg.step.data.option.play
          const currentPlayData = currentStepData.value.data.option.play

          // Push 的 data 並不包含全部的 step 資料, 因此只更新相同 Push 過來的 key 的值
          const keyToUpdate = Object.keys(newPlayData)[0]

          if (keyToUpdate && keyToUpdate in currentPlayData) {
            ;(currentPlayData as any)[keyToUpdate] =
              newPlayData[keyToUpdate as keyof typeof newPlayData]
          }

          // for (const key in newPlayData) {
          //   if (key in currentPlayData) {
          //     currentPlayData[key as keyof typeof currentPlayData] = {
          //       ...(currentPlayData as any)[key],
          //       ...(newPlayData as any)[key],
          //     }
          //   }
          // }
        }
      }
    })
  }

  // 每當切換遊戲 (Game) 或 玩法 (Play) 時，更新當前玩法之盤面 (Step)
  watch(
    [isEventsBinded, currentDetailPlayId, () => gameStore.currentGameId],
    ([newEventBinded, newPlayId, newGameId]) => {
      if (!newEventBinded || !newPlayId || !newGameId) return

      getGameStepOfPlay({ gameId: newGameId, playId: newPlayId })
    },
  )

  watch(currentMainPlayId, () => {
    gameStore.resetSymbolPickers()
  })

  return {
    currentMainPlayId: readonly(currentMainPlayId),
    currentDetailPlayId,
    currentStepData,
    updateMainPlayId,
    resetPlayId,
    bindEvents,
    getGameStepOfPlay,
  }
})
