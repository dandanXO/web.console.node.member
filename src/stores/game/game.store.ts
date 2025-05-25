import { defineStore } from 'pinia'
import BigNumber from 'bignumber.js'
import { ref, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import {
  ErrorCode,
  type GameSetting,
  type SocketResponseData,
  type GameTypeId,
  type SpanInfo,
  type ShengxiaoShuangmianPlayType,
  type ShengxiaoTemaPlayType,
  type ZodiacType,
  type ShuangmianSymbol,
  type MainPlayType,
  SpanStatus,
} from '@/types'
import { useSocketStore, useAuthStore, usePlayStore } from '@/stores'
import { DEFAULT_NUMBERS_COUNT, fallbackXiaosSets, gameTypeIdTitleMap } from '@/utils/constants'
import { useSelectedNumbers, useSelectedSymbols, useZhupengPicker } from '@/composables'

type ControlMode = 'CF1' | 'CF2'
type ControlType = 'CTA' | 'CTB'
type ControlGroup = 'CGM' | 'CGS'

export const useGameStore = defineStore('game', () => {
  const route = useRoute()
  const router = useRouter()
  const playStore = usePlayStore()
  const authStore = useAuthStore()
  const socketStore = useSocketStore()

  const currentGameId = ref()
  const currentGameSetting = ref<GameSetting | undefined>()
  const currentGameSubPlaySettingsMap = ref<
    Map<
      string,
      {
        enabled: boolean
        set: Map<string, boolean>
      }
    >
  >(new Map())
  const currentGameNumbersCount = computed<number>(() => {
    return currentGameSetting.value?.data?.numbers.length ?? DEFAULT_NUMBERS_COUNT
  })
  const currentXiaosOrder = computed(
    () => currentGameSetting.value?.data?.xiaos || Object.keys(fallbackXiaosSets),
  )
  const availableGames = ref<GameSetting[]>([])

  /**
   * TODO: 下列資料要從 game settings 中動態獲取
   */
  const warningNumbersSet = ref(new Set<number>())
  const maxBetCap = ref<number>(2400000)
  const maxBetUnits = ref<number>(10)
  const minBetUnits = ref<number>(0.01)

  // 監聽路由參數中的 gameId，確保其為有效的遊戲類型，否則重定向到大廳
  watch(
    () => route.params.gameId,
    (newGameId) => {
      if (Object.keys(gameTypeIdTitleMap).includes(newGameId as GameTypeId)) {
        currentGameId.value = newGameId as GameTypeId
      } else {
        router.push({ name: 'lobby' })
      }
    },
  )

  const updateAvailableGames = (games: GameSetting[]) => {
    availableGames.value = games
  }

  // TODO: put into self custody play store
  const currentShengxiaoShuangmianId = ref<ShengxiaoShuangmianPlayType>('TEMA')

  // TODO: put into self custody play store
  const currentShengxiaoTemaId = ref<ShengxiaoTemaPlayType>('ERXIAO')

  const currentSpanInfo = computed<SpanInfo | undefined>(() => currentGameSetting.value?.span)

  const spanStatus = computed(() => {
    if (!currentSpanInfo.value) return SpanStatus.closed
    return authStore.isOddsMode ? currentSpanInfo.value.status_2 : currentSpanInfo.value.status_1
  })

  /**
   * 是否開盤
   */
  const isSpanOpened = computed(() => spanStatus.value === SpanStatus.opened)

  /**
   * TODO: put into self custody play store, remove from here (SL-955)
   */
  const {
    sortedSelectedNumbers,
    selectedNumbersSet,
    toggleSelectedNumber,
    clearSelectedNumbers,
    addSelectedNumbers,
    hasSelectedNumbers,
    isSameSelectedNumbers,
  } = useSelectedNumbers()

  const { sortedSelectedSymbols, selectedSymbolsSet, toggleSelectedSymbol, clearSelectedSymbols } =
    useSelectedSymbols()

  // TODO: Move to self custody play stores
  const {
    currentPillarIndex,
    hasCurrentPillar,
    numberPillarMap,
    pillarNumbersMap,
    selectedPillarNumbers,
    isPillarsContinuous,
    getPillarNumbers,
    getFirstEmptyPillarIndex,
    hasEmptyPillarInRange,
    resetCurrentPillarIndex,
    setCurrentPillarIndex,
    isSamePillarNumbers,
    togglePillarNumber,
    addPillarNumbers,
    clearPillarNumbers,
    clearAllPillarsNumbers,
  } = useZhupengPicker()

  // 監聽路由參數中的 gameId，確保其為有效的遊戲類型，否則重定向到大廳
  watch(
    () => route.params.gameId,
    (newGameId) => {
      if (Object.keys(gameTypeIdTitleMap).includes(newGameId as GameTypeId)) {
        currentGameId.value = newGameId as GameTypeId
      } else {
        router.push({ name: 'lobby' })
      }
    },
  )

  watch(
    () => playStore.currentMainPlayId,
    () => {
      // TODO: put into self custody play store
      currentShengxiaoShuangmianId.value = 'TEMA'

      // TODO: put into self custody play store
      currentShengxiaoTemaId.value = 'ERXIAO'
      resetSymbolPickers()
    },
  )

  const updateCurrentGameSetting = (game: GameSetting) => {
    currentGameSetting.value = game
  }

  const bindEvents = () => {
    // WS: 02.03
    socketStore.on('RSP.GET.games', (data: SocketResponseData<{ games: GameSetting[] }>) => {
      if (data.err === ErrorCode.success) {
        updateAvailableGames(data.msg.games)
      }
    })

    // WS: 02.03
    socketStore.on('PUSH.games', (data: SocketResponseData<{ games: GameSetting[] }>) => {
      if (data.err === ErrorCode.success) {
        updateAvailableGames(data.msg.games)
      }
    })

    // WS: 02.04
    socketStore.on('RSP.GET.game', (data: SocketResponseData<{ game: GameSetting }>) => {
      if (data.err === ErrorCode.success) {
        updateCurrentGameSetting(data.msg.game)
      }
    })

    // WS: 02.04
    socketStore.on('PUSH.game', (data: SocketResponseData<{ game: GameSetting }>) => {
      if (data.err === ErrorCode.success) {
        updateCurrentGameSetting(data.msg.game)
      }
    })
  }

  const getGamesFromWs = () => {
    // WS: 02.03
    socketStore.emit({
      action: 'REQ.GET.games',
      data: {
        query: {
          fields: 'span', // 需要 span 資訊以展示遊戲細節數據 (e.g., 開關盤狀態 & 時間...etc.)
        },
      },
    })
  }

  const getGameFromWs = (gameId: GameTypeId) => {
    // WS: 02.04
    socketStore.emit({
      action: 'REQ.GET.game',
      data: {
        route: {
          game_id: gameId,
        },
      },
    })
  }

  watch(
    currentGameId,
    (newGameId) => {
      if (!newGameId) return
      getGameFromWs(newGameId)
    },
    {
      immediate: true,
    },
  )

  const updateCurrentGameSubPlaySettingsMap = () => {
    const [mode, type, group] = [
      authStore.userControlMode,
      authStore.userControlType,
      authStore.userControlGroup,
    ]
    const currentGameSubPlaySettings =
      currentGameSetting.value?.data?.option.play[playStore.currentMainPlayId as MainPlayType]?.[
        mode as ControlMode
      ]?.[type as ControlType]?.[group as ControlGroup]?.play

    if (!currentGameSubPlaySettings) return

    // currentGameSubPlaySettingsMap 要儲存兩個資料, key是子玩法名稱, value則是 enabled 和 set
    // 由 WS 回傳的資料格式如下: enabled: boolean, set是 Object
    // 如果子玩法裡面的某種小玩法key, 存在於 set, 表示該小玩法可顯示。
    // ex. SHUANGMIAN
    // enabled: true , 雙面可顯示
    // set.includes('NS_E') => 總和雙顯示
    Object.keys(currentGameSubPlaySettings).forEach((subPlayType) => {
      const playSetting = currentGameSubPlaySettings[subPlayType]

      currentGameSubPlaySettingsMap.value?.set(subPlayType, {
        enabled: playSetting?.enabled || false,
        set: new Map(Object.entries(playSetting?.set || {}).map(([key]) => [key, true])),
      })
    })
  }

  watch(
    () => [
      currentGameId,
      currentGameSetting,
      playStore.currentMainPlayId,
      authStore.userControlMode,
      authStore.userControlType,
      authStore.userControlGroup,
    ],
    ([newGameId, newGameSetting]) => {
      if (!newGameId || !newGameSetting) return
      updateCurrentGameSubPlaySettingsMap()
    },
    { immediate: true, deep: true },
  )

  // TODO: put into self custody play store
  const resetNumberPickers = ({ isMobile = false } = {}) => {
    // clear selection
    clearSelectedNumbers()
    clearAllPillarsNumbers()
    isMobile ? resetCurrentPillarIndex() : setCurrentPillarIndex(0)
  }

  // TODO: put into self custody play store
  const resetSymbolPickers = () => {
    clearSelectedSymbols()
  }

  // TODO: put into self custody play store
  const clearBets = () => {
    if (authStore.isOddsMode) {
      resetNumberPickers()
    } else {
      // TODO: reset 成本盤選號/下注狀態
    }
  }

  // TODO: move to bet store
  // 生肖下注明細: 用以呼叫"送出注單 API" 的 raw data object
  const shengxiaoBetsMap = ref(new Map<string, number>())

  // TODO: put to bet store
  const shengxiaoPickerTotalBetUnits = computed(() => {
    return Array.from(shengxiaoBetsMap.value.values()).reduce(
      (total, betUnits) => new BigNumber(total).plus(betUnits || 0).toString(),
      '0',
    )
  })

  // TODO: put into bet store
  const updateShengxiaoBet = ({
    zodiac,
    units,
  }: {
    zodiac: ZodiacType | ShuangmianSymbol
    units: number
  }) => {
    shengxiaoBetsMap.value.set(zodiac, units)
  }

  // TODO: put into bet store
  const incrementShengxiaoBet = ({
    zodiac,
    incrementUnits,
  }: {
    zodiac: ZodiacType | ShuangmianSymbol
    incrementUnits: number
  }) => {
    const currentUnits = shengxiaoBetsMap.value.get(zodiac) || 0
    const newUnits = new BigNumber(currentUnits).plus(incrementUnits).toNumber()
    shengxiaoBetsMap.value.set(zodiac, newUnits)
  }

  // TODO: put into bet store
  const clearShengxiaoBets = () => {
    shengxiaoBetsMap.value.clear()
  }

  // TODO: put into bet store
  const deleteShengxiaoBet = ({ zodiac }: { zodiac: ZodiacType | ShuangmianSymbol }) => {
    shengxiaoBetsMap.value.delete(zodiac)
  }

  return {
    shengxiaoBetsMap,
    shengxiaoPickerTotalBetUnits,
    availableGames,
    selectedNumbersSet,
    selectedSymbolsSet,
    warningNumbersSet,
    maxBetCap,
    maxBetUnits,
    minBetUnits,
    currentGameId,
    currentGameSetting,
    currentShengxiaoShuangmianId,
    currentShengxiaoTemaId,
    currentXiaosOrder,
    currentGameNumbersCount,
    currentSpanInfo,
    sortedSelectedNumbers,
    sortedSelectedSymbols,
    currentPillarIndex,
    hasCurrentPillar,
    numberPillarMap,
    pillarNumbersMap,
    selectedPillarNumbers,
    isPillarsContinuous,
    spanStatus,
    isSpanOpened,
    bindEvents,
    getGamesFromWs,
    getGameFromWs,
    hasSelectedNumbers,
    isSameSelectedNumbers,
    clearSelectedNumbers,
    clearSelectedSymbols,
    toggleSelectedNumber,
    toggleSelectedSymbol,
    addSelectedNumbers,
    resetNumberPickers,
    resetSymbolPickers,
    clearBets,
    updateShengxiaoBet,
    incrementShengxiaoBet,
    clearShengxiaoBets,
    deleteShengxiaoBet,
    getPillarNumbers,
    getFirstEmptyPillarIndex,
    hasEmptyPillarInRange,
    resetCurrentPillarIndex,
    setCurrentPillarIndex,
    isSamePillarNumbers,
    togglePillarNumber,
    addPillarNumbers,
    clearPillarNumbers,
    clearAllPillarsNumbers,
    currentGameSubPlaySettingsMap,
  }
})
