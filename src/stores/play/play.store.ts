import { defineStore } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import { ref, watch, computed, type Ref, type ComputedRef, type WritableComputedRef } from 'vue'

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
  currentMainPlayId: WritableComputedRef<MainPlayType>
  currentDetailPlayId: ComputedRef<DetailPlayType>
  previousMainPlayId: Ref<MainPlayType>
  currentStepData: Ref<Step | undefined>
  updateMainPlayId: (id: MainPlayType) => void
  resetPlayId: () => void
  bindEvents: () => void
  getGameStepOfPlay: ({ gameId, playId }: { gameId: GameTypeId; playId: DetailPlayType }) => void
}

export const usePlayStore = defineStore('play', (): PlayStoreReturn => {
  const route = useRoute()
  const router = useRouter()
  const socketStore = useSocketStore()
  const gameStore = useGameStore()
  const duoxuanPlayStore = useDuoxuanPlayStore()
  const appStore = useAppStore()

  // 主玩法 ID（對應 PlayNav 第一層的 id）
  const currentMainPlayId = computed({
    get: () => {
      const playId = route.params.playId
      const gameId = route.params.gameId
      const defaultPlayId = appStore.getDefaultPlayId()

      // Guard against undefined route params during page refresh
      if (!playId || !gameId) {
        return defaultPlayId
      }

      if (appStore.isValidPlayId(playId)) {
        return playId
      }

      // Invalid playId - update URL and return default
      router.replace({
        name: 'game',
        params: {
          gameId,
          playId: defaultPlayId,
        },
      })
      return defaultPlayId
    },
    set(v) {
      router.push({
        name: 'game',
        params: { playId: v },
      })
    },
  })

  // WS 請求用的子玩法 ID（如星碰下有分為連碰or柱碰；若無子玩法之玩法，則同主玩法 ID）
  const currentDetailPlayId = computed<DetailPlayType>(() => {
    const duoxuanPlays = [
      'DUOXUANZHONG_FUXUAN',
      'DUOXUANBUZHONG_FUXUAN',
      'DUOXUANZHONG_DUOZU',
      'DUOXUANBUZHONG_DUOZU',
    ]
    if (duoxuanPlays.includes(currentMainPlayId.value)) {
      return duoxuanPlayStore.currentDuoxuanId
    }
    return currentMainPlayId.value
  })
  const isEventsBinded = ref(false)
  const currentStepData = ref<Step>()

  // 記錄上一次的 main playId，不受路由影響
  const previousMainPlayId = ref<MainPlayType>(appStore.getDefaultPlayId())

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
      /**
       * 只接收當前 game_id & play_id 的 PUSH 訊號;
       *
       * 後端一次只會 PUSH 一種子玩法過來, 因此:
       * 1. 當 currentStepData 為空時, 直接更新 currentStepData;
       * 2. 當 currentStepData 不為空時, 只更新相同 Push 過來的 play_id key 值
       *
       * Example: 當 currentStepData 已有二三四星盤面, PUSH 過來四星盤面時, 覆蓋四星盤面, 二三星盤面維持不變
       */
      if (
        data.err === ErrorCode.success &&
        data.msg.step.game_id === gameStore.currentGameId &&
        (data.msg.step.play_id.includes(currentMainPlayId.value) ||
          data.msg.step.play_id === currentDetailPlayId.value)
      ) {
        if (currentStepData.value) {
          const pushedPlayData = data.msg.step.data.option.play
          const currentPlayData = currentStepData.value.data.option.play
          const [keyToUpdate] = Object.keys(pushedPlayData)

          if (keyToUpdate) {
            ;(currentPlayData as any)[keyToUpdate] =
              pushedPlayData[keyToUpdate as keyof typeof pushedPlayData]
          }
        } else {
          currentStepData.value = data.msg.step
        }
      }
    })
  }

  // 每當切換遊戲 (Game) 或 玩法 (Play) 時，更新當前玩法之盤面 (Step)
  watch(
    [
      isEventsBinded,
      currentDetailPlayId,
      () => gameStore.currentGameId,
      () => socketStore.isConnected,
    ],
    ([newEventBinded, newPlayId, newGameId, newIsConnected]) => {
      if (!newEventBinded || !newPlayId || !newGameId || !newIsConnected) return
      getGameStepOfPlay({ gameId: newGameId, playId: newPlayId })
    },
  )

  // 投注記錄按下返回遊戲的時候, 需要紀錄上一次的玩法,
  // currentMainPlayId 在切換路由的時候會被重置, 因此需要監聽 currentMainPlayId 的變化
  watch(currentMainPlayId, (newPlayId, oldPlayId) => {
    if (oldPlayId && oldPlayId !== newPlayId) {
      previousMainPlayId.value = oldPlayId
    }
  })

  return {
    currentMainPlayId,
    currentDetailPlayId,
    previousMainPlayId,
    currentStepData,
    updateMainPlayId,
    resetPlayId,
    bindEvents,
    getGameStepOfPlay,
  }
})
