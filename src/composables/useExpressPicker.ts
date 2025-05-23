import {
  useAppStore,
  useGameStore,
  usePlayStore,
  useTiandipengPlayStore,
  useXingpengPlayStore,
  useDuoxuanPlayStore,
} from '@/stores'
import { QuickSelectionType, SumSelectionType, type ZodiacType } from '@/types'
import { qiuseSets, DUOXUAN_DUOZU_NUMS } from '@/utils/constants'
import { getDigitsSum } from '@/utils/numbers'

export const useExpressPicker = () => {
  const appStore = useAppStore()
  const gameStore = useGameStore()
  const playStore = usePlayStore()
  const xingpengPlayStore = useXingpengPlayStore()
  const tiandipengPlayStore = useTiandipengPlayStore()
  const duoxuanPlayStore = useDuoxuanPlayStore()
  const getNumbersByLine = (digit: number) => {
    // digit = 0 => arr = [00, 11, 22, ..., 77, 88, 99]
    // digit = 1 => arr = [01, 12, 23, ..., 78, 89, 90]
    // digit = 2 => arr = [02, 13, 24, ..., 79, 80, 91]
    // ...
    // digit = 9 => arr = [09, 10, 21, ..., 76, 87, 98]
    // 按規律得知：從 digit 開始疊加 11*n，遇到尾數 9 則進位乙次，再繼續疊加 11*n

    const arr = []

    for (let num = digit; num <= 99; num += 11) {
      arr.push(num)
      if (num % 10 === 9) {
        num += 1
        num <= 99 && arr.push(num)
      }
    }

    return arr
  }

  const getNumbersByTens = (digit: number) => {
    const arr = []
    const numbersCount =
      playStore.currentMainPlayId === 'TAIHAO' ? 99 : gameStore.currentGameNumbersCount
    const initNumber = playStore.currentMainPlayId === 'TAIHAO' ? 0 : 1

    for (let num = digit === 0 ? initNumber : digit * 10; num < digit * 10 + 10; num++) {
      if (num <= numbersCount) {
        arr.push(num)
      }
    }

    return arr
  }

  const getNumbersByOnes = (digit: number) => {
    const arr = []
    const numbersCount =
      playStore.currentMainPlayId === 'TAIHAO' ? 99 : gameStore.currentGameNumbersCount
    const initNumber = playStore.currentMainPlayId === 'TAIHAO' ? 0 : 10

    let num = digit === 0 ? initNumber : digit
    while (num <= numbersCount) {
      arr.push(num)
      num += 10
    }

    return arr
  }

  const getNumbersByZodiac = (zodiac: ZodiacType) => {
    const zodiacArr = [...appStore.orderedXiaosSets[zodiac]]
    return zodiacArr.filter((num) => num <= gameStore.currentGameNumbersCount)
  }

  const getNumbersByQuickType = (quickType: QuickSelectionType) => {
    const arr = []

    switch (quickType) {
      case QuickSelectionType.red:
      case QuickSelectionType.blue:
      case QuickSelectionType.green: {
        const colorArr = [...qiuseSets[quickType]].filter(
          (num) => num <= gameStore.currentGameNumbersCount,
        )
        arr.push(...colorArr)
        break
      }
      case QuickSelectionType.all: {
        for (let num = 1; num <= gameStore.currentGameNumbersCount; num++) {
          arr.push(num)
        }
        break
      }
      case QuickSelectionType.odd: {
        for (let num = 1; num <= Math.ceil(gameStore.currentGameNumbersCount / 2); num++) {
          arr.push(num * 2 - 1)
        }
        break
      }
      case QuickSelectionType.even: {
        for (let num = 1; num <= Math.floor(gameStore.currentGameNumbersCount / 2); num++) {
          arr.push(num * 2)
        }
        break
      }
      case QuickSelectionType.big: {
        for (
          let num = Math.ceil(gameStore.currentGameNumbersCount / 2);
          num <= gameStore.currentGameNumbersCount;
          num++
        ) {
          arr.push(num)
        }
        break
      }
      case QuickSelectionType.small: {
        for (let num = 1; num <= Math.floor(gameStore.currentGameNumbersCount / 2); num++) {
          arr.push(num)
        }
        break
      }
    }

    return arr
  }

  const getNumbersBySumType = (sumType: SumSelectionType) => {
    const arr = []

    switch (sumType) {
      case SumSelectionType.sumOdd: {
        for (let num = 1; num <= gameStore.currentGameNumbersCount; num++) {
          if (getDigitsSum(num) % 2 !== 0) {
            arr.push(num)
          }
        }
        break
      }
      case SumSelectionType.sumEven: {
        for (let num = 1; num <= gameStore.currentGameNumbersCount; num++) {
          if (getDigitsSum(num) % 2 === 0) {
            arr.push(num)
          }
        }
        break
      }
      case SumSelectionType.sumBig: {
        for (let num = 1; num <= gameStore.currentGameNumbersCount; num++) {
          if (getDigitsSum(num) > 6) {
            arr.push(num)
          }
        }
        break
      }
      case SumSelectionType.sumSmall: {
        for (let num = 1; num <= gameStore.currentGameNumbersCount; num++) {
          if (getDigitsSum(num) < 7) {
            arr.push(num)
          }
        }
        break
      }
    }

    return arr
  }

  const zhupengLikeQuickSelect = (arr: number[]) => {
    if (gameStore.isSamePillarNumbers(arr)) {
      gameStore.clearPillarNumbers()
    } else {
      gameStore.clearPillarNumbers()
      gameStore.addPillarNumbers(arr)
    }
  }

  const taihaoQuickSelect = (arr: number[]) => {
    if (gameStore.hasSelectedNumbers(arr)) {
      gameStore.clearSelectedNumbers(arr)
    } else {
      gameStore.addSelectedNumbers(arr)
    }
  }

  const duoxuanDuozuQuickSelect = (arr: number[]) => {
    duoxuanPlayStore.addDuoxuanDuozuNumberSet(arr)

    const duozuSetNum = DUOXUAN_DUOZU_NUMS[duoxuanPlayStore.currentDuoxuanId]
    if (arr.length === duozuSetNum) {
      duoxuanPlayStore.currentDuozuNumberSetIndex++
      duoxuanPlayStore.duozuSelectedSets.push([])
    }
  }

  const commonQuickSelect = (arr: number[]) => {
    if (gameStore.isSameSelectedNumbers(arr)) {
      gameStore.clearSelectedNumbers()
    } else {
      gameStore.clearSelectedNumbers()
      gameStore.addSelectedNumbers(arr)
    }
  }

  // FIXME: 最終要棄用此方法，因為 ExpressPicker 的 quick-select emit 個別處理 (SL-955)
  const quickSelect = (arr: number[]) => {
    if (playStore.currentMainPlayId === 'XINGPENG' && xingpengPlayStore.isZhupengLike) {
      zhupengLikeQuickSelect(arr)
    } else if (
      playStore.currentMainPlayId === 'TIANDIPENG' &&
      tiandipengPlayStore.isTianZhupengLike
    ) {
      zhupengLikeQuickSelect(arr)
    } else if (playStore.currentMainPlayId === 'TAIHAO') {
      taihaoQuickSelect(arr)
    } else if (duoxuanPlayStore.isDuoxuanDuozu) {
      duoxuanDuozuQuickSelect(arr)
    } else {
      commonQuickSelect(arr)
    }
  }

  return {
    getNumbersByLine,
    getNumbersByTens,
    getNumbersByOnes,
    getNumbersByZodiac,
    getNumbersByQuickType,
    getNumbersBySumType,
    quickSelect,
  }
}
