// ... existing code ...
import { computed, type Ref } from 'vue'
import type { GameTypeId } from '@/types/game'
import { useSpanStore } from '@/stores'
import { gameResultCountFallbackMap } from '@/utils/constants'

export function useGameResults(gameFilterId: Ref<string | GameTypeId>) {
  const spanStore = useSpanStore()
  const isTie = '-'
  const isEvenSmall = ['E', 'S']

  const currentBallCount = computed(() => {
    const gameResult = spanStore.gameResults?.[0]

    return {
      general: gameResult?.result?.general?.length
        ? gameResult?.result?.general.length
        : gameResultCountFallbackMap[gameFilterId.value as GameTypeId]?.general,
      special: gameResult?.result?.special?.length
        ? gameResult?.result?.special.length
        : gameResultCountFallbackMap[gameFilterId.value as GameTypeId]?.special,

      taihao: gameResult?.result?.TAIHAO?.length
        ? gameResult?.result?.TAIHAO.length
        : gameResultCountFallbackMap[gameFilterId.value as GameTypeId]?.taihao,
    }
  })

  const getGameResultColumnHeaders = computed(() => {
    const zhengmaCount = currentBallCount.value.general
    const taihaoCount = currentBallCount.value.taihao

    // 欄位動態計算, 六合彩 => 6正碼, 5台號
    const zhengmaTitle = Array.from(
      { length: zhengmaCount },
      (_, index) => `gameResults.zheng${index + 1}`,
    )

    const taihaoTitle = Array.from(
      { length: taihaoCount },
      (_, index) => `gameResults.taihao${index + 1}`,
    )

    return [
      'gameResults.tedanshuang',
      'gameResults.tedaxiao',
      ...zhengmaTitle,
      ...taihaoTitle,
      'gameResults.teweisan',
      'gameResults.total',
    ]
  })

  const createDefaultArray = (length: number) => Array.from({ length }, () => '')

  const formattedGameResults = computed(() => {
    const ballCounts = gameResultCountFallbackMap[gameFilterId.value as GameTypeId]
    if (!ballCounts || !gameResultCountFallbackMap[gameFilterId.value as GameTypeId]) {
      console.warn(`No fallback counts found for game type: ${gameFilterId.value}`)
      return []
    }
    return spanStore.gameResults.map((gameResult) => {
      const result = gameResult.result
      return {
        ...gameResult,
        result: {
          ...result,
          general: result?.general?.length
            ? result?.general
            : createDefaultArray(ballCounts.general),
          special: result?.special?.length
            ? result?.special
            : createDefaultArray(ballCounts.special),
          ZHENGMA_OE: result?.ZHENGMA_OE?.length
            ? result?.ZHENGMA_OE
            : createDefaultArray(ballCounts.general),
          ZHENGMA_LS: result?.ZHENGMA_LS?.length
            ? result?.ZHENGMA_LS
            : createDefaultArray(ballCounts.general),
          TEMA_OE: result?.TEMA_OE?.length
            ? result?.TEMA_OE
            : createDefaultArray(ballCounts.special),
          TEMA_LS: result?.TEMA_LS?.length
            ? result?.TEMA_LS
            : createDefaultArray(ballCounts.special),
          TAIHAO: result?.TAIHAO?.length ? result?.TAIHAO : createDefaultArray(ballCounts.taihao),
        },
      }
    })
  })

  const getEvenSmallClass = (value: string) => {
    if (value === isTie) return 'text-txt-card-tit'
    return isEvenSmall.includes(value) ? 'text-wave-blue' : 'text-txt-attention'
  }

  const getMobileEvenSmallClass = (value: string) => {
    return isEvenSmall.includes(value) ? 'text-txt-plateB' : 'text-txt-attention-normal'
  }

  return {
    currentBallCount,
    formattedGameResults,
    getEvenSmallClass,
    getMobileEvenSmallClass,
    getGameResultColumnHeaders,
  }
}
