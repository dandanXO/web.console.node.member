import { ref, readonly } from 'vue'
import { defineStore } from 'pinia'
import BigNumber from 'bignumber.js'

import { QiuseTypes, type Order, type Slip, type MainPlayType } from '@/types'
import { padLeadingZero } from '@/utils/numbers'
import { qiuseBetTypeToSymbolMap } from '@/utils/constants'
import {
  useAuthStore,
  useGameStore,
  usePlayStore,
  useQiusePlayStore,
  useQuancheTemaZhengmaPlayStore,
  useSocketStore,
} from '@/stores'

import { useDanmaBets } from './useDanmaBets'
import { useShuangmianBets } from './useShuangmianBets'

export const useBetStore = defineStore('bet', () => {
  const authStore = useAuthStore()
  const playStore = usePlayStore()
  const gameStore = useGameStore()
  const socketStore = useSocketStore()
  const quancheTemaZhengmaPlayStore = useQuancheTemaZhengmaPlayStore()
  const qiusePlayStore = useQiusePlayStore()

  const isConfirmBetLoading = ref(false)

  // 單碼玩法下注狀態
  const { danmaBetsMap, totalDanmaBetsUnits, updateDanmaBetsMap, clearDanmaBetsMap } =
    useDanmaBets()

  // 雙面玩法下注狀態
  const {
    shuangmianBetsMap,
    totalShuangmianBetsUnits,
    updateShuangmianBetsMap,
    clearShuangmianBetsMap,
  } = useShuangmianBets()

  const postBetsToWs = ({
    isTest = false,
    isShuangmian = false,
  }: {
    isTest?: boolean
    isShuangmian?: boolean
  } = {}) => {
    const generateBaseOrder = (slips: Slip[]): Order => ({
      game_id: gameStore.currentGameId,
      play_id: playStore.currentMainPlayId,
      span_id: gameStore.currentGameSetting?.span?.id!,
      slips,
    })

    if (!isTest) {
      isConfirmBetLoading.value = true
    }

    let slips: Slip[] = []
    const orders: Order[] = []

    switch (playStore.currentDetailPlayId) {
      case 'QUANCHE':
      case 'TEMA':
      case 'ZHENGMA': {
        slips = isShuangmian
          ? generateShuangmianSlips({
              isOddsMode: authStore.isOddsMode,
              playId: playStore.currentMainPlayId,
              serial: quancheTemaZhengmaPlayStore.zhengmaBallIndex,
              betsMap: shuangmianBetsMap.value,
            })
          : generateQuancheTemaZhengmaSlips({
              isOddsMode: authStore.isOddsMode,
              playId: playStore.currentMainPlayId,
              serial: quancheTemaZhengmaPlayStore.zhengmaBallIndex,
              betsMap: danmaBetsMap.value,
            })

        if (slips.length === 0 || !gameStore.currentGameSetting?.span?.id) break

        orders.push({
          game_id: gameStore.currentGameId,
          play_id: isShuangmian
            ? `${playStore.currentMainPlayId}_SHUANGMIAN`
            : playStore.currentMainPlayId,
          span_id: gameStore.currentGameSetting.span.id,
          slips,
        })

        break
      }

      case 'QIUSE': {
        slips = generateQiuseSlips({
          isOddsMode: authStore.isOddsMode,
          serial: qiusePlayStore.ballIndex,
          betsMap: danmaBetsMap.value,
        })

        if (slips.length === 0 || !gameStore.currentGameSetting?.span?.id) break

        orders.push(generateBaseOrder(slips))

        break
      }

      case 'TAIHAO': {
        slips = generateTaihaoTewei3Slips({
          isOddsMode: authStore.isOddsMode,
          betsMap: danmaBetsMap.value,
        })

        if (slips.length === 0 || !gameStore.currentGameSetting?.span?.id) break

        orders.push(generateBaseOrder(slips))

        break
      }

      case 'TEWEI3': {
        slips = generateTaihaoTewei3Slips({
          isOddsMode: authStore.isOddsMode,
          betsMap: danmaBetsMap.value,
        })

        if (slips.length === 0 || !gameStore.currentGameSetting?.span?.id) break

        orders.push(generateBaseOrder(slips))

        break
      }

      // TODO: 星碰子玩法

      // TODO: 天地碰子玩法

      // TODO: 多選子玩法
    }

    if (orders.length > 0) {
      const reqMsg = {
        action: 'REQ.POST.bet',
        data: {
          test: isTest,
          orders,
        },
      }
      socketStore.emit(reqMsg)

      // FIXME: 最終目的是不要透過 return 來傳值, 而是透過 bet.store 中的 ref 進行動態渲染
      return reqMsg
    }
  }

  const updateConfirmBetLoading = (isLoading: boolean) => {
    isConfirmBetLoading.value = isLoading
  }

  return {
    isConfirmBetLoading: readonly(isConfirmBetLoading),
    danmaBetsMap,
    totalDanmaBetsUnits,
    updateDanmaBetsMap,
    clearDanmaBetsMap,
    shuangmianBetsMap,
    totalShuangmianBetsUnits,
    updateShuangmianBetsMap,
    clearShuangmianBetsMap,
    postBetsToWs,
    updateConfirmBetLoading,
  }
})

export function generateQuancheTemaZhengmaSlips({
  isOddsMode,
  playId,
  serial,
  betsMap,
}: {
  isOddsMode: boolean
  playId: MainPlayType
  serial: string
  betsMap: Map<string, number>
}): Slip[] {
  const slips: Slip[] = []

  if (isOddsMode) {
    if (betsMap?.size === 0) return slips

    betsMap.forEach((unit, number) => {
      if (BigNumber(unit).gt(0)) {
        const slipBaseData = {
          number: padLeadingZero(number, 2),
          amount: String(unit),
        }

        let slipData
        if (playId === 'ZHENGMA') {
          slipData = {
            ...slipBaseData,
            serial,
          }
        } else {
          slipData = slipBaseData
        }

        slips.push({ data: slipData })
      }
    })
  } else {
    if (betsMap?.size === 0) return slips

    betsMap.forEach((unit, number) => {
      if (BigNumber(unit).gt(0)) {
        const slipBaseData = {
          number: padLeadingZero(number, 2),
          unit: String(unit),
        }

        const slipData =
          playId === 'ZHENGMA'
            ? {
                ...slipBaseData,
                serial,
              }
            : slipBaseData

        slips.push({ data: slipData })
      }
    })
  }

  return slips
}

const generateQiuseSlips = ({
  isOddsMode,
  serial = 0,
  betsMap,
}: {
  isOddsMode: boolean
  serial: number
  betsMap: Map<string, number>
}) => {
  const slips: Slip[] = []

  if (isOddsMode) {
    if (betsMap.size === 0) return slips

    betsMap.forEach((unit, betTypeKey) => {
      if (!BigNumber(unit).gt(0)) return

      const [color, betType] = betTypeKey.split('-')
      const baseSymbol = color.toUpperCase()[0]
      const suffix = qiuseBetTypeToSymbolMap[betType as QiuseTypes] || ''
      const symbol = `${baseSymbol}${suffix}`

      slips.push({
        data: {
          serial: serial === 0 ? 'special_1' : `general_${serial}`,
          amount: unit.toString(),
          symbol,
        },
      })
    })
  } else {
    // TODO: 成本盤 slips
  }

  return slips
}

const generateShuangmianSlips = ({
  isOddsMode,
  playId,
  serial,
  betsMap,
}: {
  isOddsMode: boolean
  playId: MainPlayType
  serial: string
  betsMap: Map<string, number>
}) => {
  const slips: Slip[] = []

  if (isOddsMode) {
    if (betsMap.size === 0) return slips

    betsMap.forEach((unit, symbol) => {
      if (BigNumber(unit).gt(0)) {
        const slipBaseData = {
          symbol,
          amount: String(unit),
        }

        const slipData =
          playId === 'ZHENGMA'
            ? {
                ...slipBaseData,
                serial,
              }
            : slipBaseData

        slips.push({
          data: slipData,
        })
      }
    })
  } else {
    // TODO: 成本盤 slips
  }

  return slips
}

const generateTaihaoTewei3Slips = ({
  isOddsMode,
  betsMap,
}: {
  isOddsMode: boolean
  betsMap: Map<string, number>
}) => {
  const slips: Slip[] = []

  if (isOddsMode) {
    if (betsMap.size === 0) return slips

    betsMap.forEach((unit, number) => {
      if (BigNumber(unit).gt(0)) {
        slips.push({
          data: {
            amount: String(unit),
            symbol: padLeadingZero(number, 2),
          },
        })
      }
    })
  } else {
    // TODO: 成本盤 slips
  }

  return slips
}
