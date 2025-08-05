import { defineStore } from 'pinia'
import BigNumber from 'bignumber.js'
import { ref, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import {
  ErrorCode,
  type GameSetting,
  type SocketResponseData,
  type GameTypeId,
  type NavbarSelectGameTypeId,
  type SpanInfo,
  type ShengxiaoShuangmianPlayType,
  type ShengxiaoTemaPlayType,
  type ZodiacType,
  type ShuangmianSymbol,
  type MainPlayType,
  type SubPlayTypes,
  SpanStatus,
} from '@/types'
import { useSocketStore, useAuthStore, usePlayStore } from '@/stores'
import {
  DEFAULT_NUMBERS_COUNT,
  fallbackXiaosSets,
  gameTypeIdTitleMap,
  numOfGeneralBallsMap,
  numOfSpecialBallsMap,
  qiuseSets49,
  qiuseSets39,
} from '@/utils/constants'

export const useGameStore = defineStore('game', () => {
  const route = useRoute()
  const router = useRouter()
  const playStore = usePlayStore()
  const authStore = useAuthStore()
  const socketStore = useSocketStore()
  const navBarCurentSelectId = ref<NavbarSelectGameTypeId>('ALL')
  const currentGameId = ref<GameTypeId>('LOTTOSIX')

  const currentGameSetting = ref<GameSetting | undefined>()
  const isEventsBinded = ref(false)

  const currentGameNumbersCount = computed<number>(() => {
    return currentGameSetting.value?.data?.numbers.length ?? DEFAULT_NUMBERS_COUNT
  })

  const isCurrentGameWith39NumbersCount = computed(() => {
    const gamesWith39Numbers = ['LOTTO539', 'LOTTOCA5']
    return gamesWith39Numbers.includes(currentGameId.value)
  })

  // Dynamic qiuseSets based on currentGameId
  const qiuseSets = computed(() => {
    return isCurrentGameWith39NumbersCount.value ? qiuseSets39 : qiuseSets49
  })

  // Get ball color by number
  const getBallColorByNumber = (number: string): string | undefined => {
    for (const [color, numbers] of Object.entries(qiuseSets.value)) {
      if (numbers.has(parseInt(number))) {
        return color
      }
    }
    return ''
  }

  // 正碼球數
  const generalBallsCount = computed(() => {
    const count = currentGameSetting.value?.data?.option.result.general

    // general 有可能是 0 | null | undefined
    return count || numOfGeneralBallsMap[currentGameId.value as GameTypeId] || 0
  })

  // 特碼球數
  const specialBallsCount = computed(() => {
    const count = currentGameSetting.value?.data?.option.result.special ?? 0

    return count ?? numOfSpecialBallsMap[currentGameId.value as GameTypeId]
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
      if (route.name === 'lobby-orders') {
        currentGameId.value = newGameId as GameTypeId
      }
      if (!newGameId) {
        return
      }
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

  const currentSpanInfo = computed<SpanInfo | undefined>(() => currentGameSetting.value?.span)

  const spanStatus = computed(() => {
    if (!currentSpanInfo.value) return SpanStatus.closed
    return authStore.isOddsMode ? currentSpanInfo.value.status_2 : currentSpanInfo.value.status_1
  })

  /**
   * 是否開盤
   */
  const isSpanOpened = computed(() => spanStatus.value === SpanStatus.opened)

  watch(
    () => playStore.currentMainPlayId,
    () => {
      // TODO: put into self custody play store
      currentShengxiaoShuangmianId.value = 'TEMA'

      // TODO: put into self custody play store
      currentShengxiaoTemaId.value = 'ERXIAO'
    },
  )

  const updateCurrentGameSetting = (game: GameSetting) => {
    currentGameSetting.value = game
  }

  const bindEvents = () => {
    isEventsBinded.value = true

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
    [currentGameId, isEventsBinded, () => socketStore.isConnected],
    ([newGameId, newIsEventsBinded, newIsConnected]) => {
      if (!newGameId || !newIsEventsBinded || !newIsConnected) return
      getGameFromWs(newGameId)
    },
  )

  // currentGameSubPlaySettingsMap 要儲存兩個資料, key是子玩法名稱, value則是 enabled 和 set
  // 由 WS 回傳的資料格式如下: enabled: boolean, set是 Object
  // 如果子玩法裡面的某種小玩法key, 存在於 set, 表示該小玩法可顯示。
  // ex. SHUANGMIAN
  // enabled: true , 雙面可顯示
  // set.includes('NS_E') => 總和雙顯示
  const currentGameSubPlaySettingsMap = computed(() => {
    const [mode, type, group] = [
      authStore.userControlMode,
      authStore.userControlType,
      authStore.userControlGroup,
    ]
    const settings = new Map<SubPlayTypes, { enabled: boolean; set: Map<string, boolean> }>()

    if (!mode || !type || !group) return settings

    const currentGameSubPlaySettings =
      currentGameSetting.value?.data?.option.play[playStore.currentMainPlayId as MainPlayType]?.[
        mode
      ]?.[type]?.[group]?.play

    Object.keys(currentGameSubPlaySettings ?? {}).forEach((subPlayType) => {
      const playSetting = currentGameSubPlaySettings?.[subPlayType as SubPlayTypes]

      if (!playSetting) return

      settings.set(subPlayType as SubPlayTypes, {
        enabled: playSetting?.enabled || false,
        set: new Map(Object.entries(playSetting?.set || {}).map(([key]) => [key, true])),
      })
    })

    return settings
  })

  /*****************************************************************************
   * FIXME: 生肖玩法邏輯應該集中到獨立玩法 play store 中 (START)
   *****************************************************************************/
  const currentShengxiaoShuangmianId = ref<ShengxiaoShuangmianPlayType>('TEMA')

  const currentShengxiaoTemaId = ref<ShengxiaoTemaPlayType>('ERXIAO')

  // 生肖下注明細: 用以呼叫"送出注單 API" 的 raw data object
  const shengxiaoBetsMap = ref(new Map<string, number>())

  const shengxiaoPickerTotalBetUnits = computed(() => {
    return Array.from(shengxiaoBetsMap.value.values()).reduce(
      (total, betUnits) => new BigNumber(total).plus(betUnits || 0).toString(),
      '0',
    )
  })

  const updateShengxiaoBet = ({
    zodiac,
    units,
  }: {
    zodiac: ZodiacType | ShuangmianSymbol
    units: number
  }) => {
    shengxiaoBetsMap.value.set(zodiac, units)
  }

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

  const clearShengxiaoBets = () => {
    shengxiaoBetsMap.value.clear()
  }

  const deleteShengxiaoBet = ({ zodiac }: { zodiac: ZodiacType | ShuangmianSymbol }) => {
    shengxiaoBetsMap.value.delete(zodiac)
  }
  /*****************************************************************************
   * FIXME: 生肖玩法邏輯應該集中到獨立玩法 play store 中 (END)
   *****************************************************************************/

  return {
    shengxiaoBetsMap,
    shengxiaoPickerTotalBetUnits,
    availableGames,
    warningNumbersSet,
    maxBetCap,
    maxBetUnits,
    minBetUnits,
    currentGameId,
    navBarCurentSelectId,
    currentGameSetting,
    currentShengxiaoShuangmianId,
    currentShengxiaoTemaId,
    currentXiaosOrder,
    currentGameNumbersCount,
    isCurrentGameWith39NumbersCount,
    qiuseSets,
    getBallColorByNumber,
    currentSpanInfo,
    spanStatus,
    isSpanOpened,
    bindEvents,
    getGamesFromWs,
    getGameFromWs,
    updateShengxiaoBet,
    incrementShengxiaoBet,
    clearShengxiaoBets,
    deleteShengxiaoBet,
    currentGameSubPlaySettingsMap,
    generalBallsCount,
    specialBallsCount,
  }
})
