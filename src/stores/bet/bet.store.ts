import { ref, readonly, computed } from 'vue'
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

export const useBetStore = defineStore('bet', () => {
  const authStore = useAuthStore()
  const playStore = usePlayStore()
  const gameStore = useGameStore()
  const socketStore = useSocketStore()
  const quancheTemaZhengmaPlayStore = useQuancheTemaZhengmaPlayStore()
  const qiusePlayStore = useQiusePlayStore()

  const isConfirmBetLoading = ref(false)
  const oddsModeBetsMap = ref(new Map<string, number>())
  const costModeBetsMap = ref(new Map<string, number>()) // TODO: 如果未來成本盤的下注模式跟賠率盤相同，則不需要分為兩個 betsMap, 獨立為一個即可

  const betsMap = computed(() =>
    authStore.isOddsMode ? oddsModeBetsMap.value : costModeBetsMap.value,
  )

  const totalBetsUnits = computed(() =>
    Array.from(betsMap.value.values())
      .reduce((total, units) => new BigNumber(total).plus(units || 0), BigNumber(0))
      .toString(),
  )

  const updateBetsMap = (key: string, units: number) => {
    betsMap.value.set(key, units)
  }

  const clearBetsMap = () => {
    betsMap.value.clear()
  }
  const postBetsToWs = ({ isTest = false }: { isTest?: boolean } = {}) => {
    if (!isTest) {
      isConfirmBetLoading.value = true
    }

    let slips: Slip[] = []
    let orders: Order[] = []

    switch (playStore.currentDetailPlayId) {
      case 'QUANCHE':
      case 'TEMA':
      case 'ZHENGMA': {
        slips = generateQuancheTemaZhengmaSlips({
          isOddsMode: authStore.isOddsMode,
          playId: playStore.currentMainPlayId,
          serial: quancheTemaZhengmaPlayStore.zhengmaBallIndex,
          oddsModeBetsMap: gameStore.numberPickerBetsMap,
          costModeBetsMap: gameStore.betsMap,
        })

        if (slips.length === 0 || !gameStore.currentGameSetting?.span?.id) break

        orders = [
          {
            game_id: gameStore.currentGameId,
            play_id: playStore.currentMainPlayId,
            span_id: gameStore.currentGameSetting.span.id,
            slips,
          },
        ]

        break
      }

      case 'QIUSE': {
        slips = generateQiuseSlips({
          isOddsMode: authStore.isOddsMode,
          serial: qiusePlayStore.ballIndex,
          betsMap: betsMap.value,
        })

        if (slips.length === 0 || !gameStore.currentGameSetting?.span?.id) break

        orders = [
          {
            game_id: gameStore.currentGameId,
            play_id: playStore.currentMainPlayId,
            span_id: gameStore.currentGameSetting.span.id,
            slips,
          },
        ]

        break
      }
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
    betsMap,
    totalBetsUnits,
    postBetsToWs,
    updateConfirmBetLoading,
    updateBetsMap,
    clearBetsMap,
  }
})

export function generateQuancheTemaZhengmaSlips({
  isOddsMode,
  playId,
  serial,
  oddsModeBetsMap,
  costModeBetsMap,
}: {
  isOddsMode: boolean
  playId: MainPlayType
  serial: string
  oddsModeBetsMap?: Map<number, number>
  costModeBetsMap?: Map<number, number>
}): Slip[] {
  const slips: Slip[] = []

  if (isOddsMode) {
    if (oddsModeBetsMap?.size === 0) return slips

    oddsModeBetsMap?.forEach((unit, number) => {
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
    if (costModeBetsMap?.size === 0) return slips

    costModeBetsMap?.forEach((unit, number) => {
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
    // TODO: 信用版下注
  }

  return slips
}
