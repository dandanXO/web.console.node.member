import { storeToRefs } from 'pinia'
import { useAppStore, useGameStore, usePlayStore } from '@/stores'
import { QuickSelectionType, SumSelectionType, type ZodiacType } from '@/types'
import { getDigitsSum } from '@/utils/numbers'

export const useExpressPicker = () => {
  const appStore = useAppStore()
  const gameStore = useGameStore()
  const playStore = usePlayStore()
  const { qiuseSets } = storeToRefs(gameStore)

  /**
   * 取得該線排所有球號
   * @param digit - 介於 1 到 10 之間
   */
  const getNumbersByLine = (digit: number) => {
    // digit = 1 => arr = [01, 12, 23, ..., 78, 89, 90]
    // digit = 2 => arr = [02, 13, 24, ..., 79, 80, 91]
    // ...
    // digit = 9 => arr = [09, 10, 21, ..., 76, 87, 98]
    // digit = 10 => arr = [00, 11, 22, ..., 77, 88, 99]
    // 按規律得知：
    // 1. 遇 digit=10 從 0 開始疊加
    const start = digit === 10 ? 0 : digit
    // 2. 從 digit 開始疊加 11*n，遇到尾數 9 則進位乙次，再繼續疊加 11*n
    const arr = []
    for (let num = start; num <= 99; num += 11) {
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

  const getTewei3NumbersByOnes = (digit: number, selectedLine: number) => {
    const arr = []
    const startRange = selectedLine
    const endRange = selectedLine + 100

    let num = startRange + digit

    if (num % 10 !== digit) {
      num = Math.floor(num / 10) * 10 + digit
    }

    if (num < startRange) {
      num += 10
    }

    while (num < endRange) {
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
        const colorArr = [...qiuseSets.value[quickType]].filter(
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
        const medianNumber = Math.floor(gameStore.currentGameNumbersCount / 2)
        for (let num = medianNumber + 1; num <= medianNumber * 2; num++) {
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

  const getNumbersByHundreds = (digit: number) => {
    const arr: number[] = []
    const startRange = digit * 100
    const endRange = digit * 100 + 100

    for (let num = startRange; num < endRange; num++) {
      arr.push(num)
    }

    return arr
  }
  return {
    getNumbersByLine,
    getNumbersByTens,
    getNumbersByOnes,
    getTewei3NumbersByOnes,
    getNumbersByZodiac,
    getNumbersByQuickType,
    getNumbersBySumType,
    getNumbersByHundreds,
  }
}
