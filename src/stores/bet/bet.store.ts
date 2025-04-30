import { ref, readonly } from 'vue'
import { defineStore } from 'pinia'

import { type Order, type Slip } from '@/types'
import {
  useAuthStore,
  useGameStore,
  usePlayStore,
  useQiusePlayStore,
  useQuancheTemaZhengmaPlayStore,
  useSocketStore,
} from '@/stores'
import {
  generateQuancheTemaZhengmaSlips,
  generateQiuseSlips,
  generateShuangmianSlips,
  generateTaihaoTewei3Slips,
} from '@/utils/bet'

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
    const generateDanmaOrder = (slips: Slip[]): Order => ({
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

        orders.push(generateDanmaOrder(slips))

        break
      }

      case 'TAIHAO': {
        slips = generateTaihaoTewei3Slips({
          isOddsMode: authStore.isOddsMode,
          betsMap: danmaBetsMap.value,
        })

        if (slips.length === 0 || !gameStore.currentGameSetting?.span?.id) break

        orders.push(generateDanmaOrder(slips))

        break
      }

      case 'TEWEI3': {
        slips = generateTaihaoTewei3Slips({
          isOddsMode: authStore.isOddsMode,
          betsMap: danmaBetsMap.value,
        })

        if (slips.length === 0 || !gameStore.currentGameSetting?.span?.id) break

        orders.push(generateDanmaOrder(slips))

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
