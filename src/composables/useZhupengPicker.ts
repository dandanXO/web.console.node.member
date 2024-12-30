import { computed, ref } from 'vue'

export const useZhupengPicker = () => {
  const currentPillarIndex = ref<number>()

  const hasCurrentPillar = computed(() => currentPillarIndex.value !== undefined)

  // 以球號為 key，標記其柱號 (使用 map 快速 toggle)
  const numberPillarMap = ref<Record<string, number>>({})

  /** 紀錄各柱的球號 **/
  const pillarNumbersMap = computed(() => {
    return Object.entries(numberPillarMap.value).reduce<Record<number, string[]>>(
      (map, [number, pillarIndex]) => {
        if (!map[pillarIndex]) {
          map[pillarIndex] = []
        }
        map[pillarIndex].push(number)
        return map
      },
      {},
    )
  })

  const selectedPillarNumbers = computed(() =>
    Object.values(numberPillarMap.value).filter((p) => p !== undefined),
  )

  const getPillarNumbers = (pillarIndex = currentPillarIndex.value) => {
    if (pillarIndex === undefined) return []

    const pillarEntries = Object.entries(numberPillarMap.value).filter(([, p]) => p === pillarIndex)
    const selectedNumbers = pillarEntries.map(([n]) => Number(n))
    return Array.from(selectedNumbers).sort((a, b) => a - b)
  }

  const getFirstEmptyPillarIndex = (maxPillarIndex: number) => {
    for (let i = 0; i < maxPillarIndex; i++) {
      if (getPillarNumbers(i).length === 0) return i
    }
    return -1
  }

  const hasEmptyPillarInRange = (pillarIndex: number) => {
    if (pillarIndex === 0) return false

    for (let i = 0; i < pillarIndex; i++) {
      if (getPillarNumbers(i).length === 0) return true
    }

    return false
  }

  // 目前球柱是否連續有球號
  const isPillarsContinuous = computed(() => {
    const biggestPillarIndex = Math.max(...Object.values(numberPillarMap.value))
    return !hasEmptyPillarInRange(biggestPillarIndex)
  })

  const resetCurrentPillarIndex = () => {
    currentPillarIndex.value = undefined
  }

  const setCurrentPillarIndex = (pillarIndex: number) => {
    // 若前面有球柱為空則無法切換
    if (hasEmptyPillarInRange(pillarIndex)) return
    currentPillarIndex.value = pillarIndex
  }

  const isSamePillarNumbers = (numbers: number[], pillarIndex = currentPillarIndex.value) => {
    if (pillarIndex === undefined) return false

    const newNumbersSet = new Set(numbers)
    const currentNumbers = getPillarNumbers(pillarIndex)
    const currentNumbersSet = new Set(currentNumbers)
    if (newNumbersSet.size !== currentNumbersSet.size) return false

    const isSameNumbers = currentNumbers.every((num) => newNumbersSet.has(num))
    return isSameNumbers
  }

  const togglePillarNumber = (number: number, pillarIndex = currentPillarIndex.value) => {
    if (pillarIndex === undefined) return

    // 如果球號沒有柱號就新增
    if (numberPillarMap.value[number] === undefined) numberPillarMap.value[number] = pillarIndex
    // 如果球號有當前柱號就刪除
    else if (numberPillarMap.value[number] === pillarIndex) delete numberPillarMap.value[number]
    // 有其他柱號則忽略
  }

  const addPillarNumbers = (numbers: number[], pillarIndex = currentPillarIndex.value) => {
    if (pillarIndex === undefined) return

    numbers.forEach((num) => {
      // 如果球號沒有柱號就新增
      if (numberPillarMap.value[num] === undefined) numberPillarMap.value[num] = pillarIndex
    })
  }

  const clearPillarNumbers = (pillarIndex = currentPillarIndex.value) => {
    if (pillarIndex === undefined) return

    const pillarEntries = Object.entries(numberPillarMap.value).filter(([, p]) => p === pillarIndex)
    pillarEntries.forEach(([n]) => delete numberPillarMap.value[n])
  }

  const clearAllPillarsNumbers = () => {
    numberPillarMap.value = {}
  }

  return {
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
  }
}
