import { computed, ref } from 'vue'

/** 天地碰的正碼可以與特碼重複號碼，但是正碼之間不可重複 */
export const useTiandipengZhupengPicker = () => {
  const pillarCount = ref(0)

  const currentPillarIndex = ref<number>()

  const hasCurrentPillar = computed(() => currentPillarIndex.value !== undefined)

  /** 特碼球號 */
  const specialPillarNumbers = ref<number[]>([])

  /** 正碼球號柱號表 */
  const generalPillarMap = ref<Record<string, number>>({}) // 球號為 key，柱號(pillarIndex > 0)為 value

  /** 紀錄各柱的球號 **/
  const pillarNumbersMap = computed(() => {
    return Object.entries(generalPillarMap.value).reduce<Record<number, string[]>>(
      (map, [number, pillarIndex]) => {
        if (!map[pillarIndex]) {
          map[pillarIndex] = []
        }
        map[pillarIndex].push(number)
        return map
      },
      { 0: specialPillarNumbers.value.map(String) },
    )
  })

  /** 依照柱號順序排列球號數列 */
  const pillarNumbersSets = computed(() =>
    Object.entries(pillarNumbersMap.value)
      .sort(([pillarA], [pillarB]) => Number(pillarA) - Number(pillarB))
      .map(([, numbers]) => numbers),
  )

  const selectedGeneralPillarNumbers = computed(() =>
    Object.entries(generalPillarMap.value)
      .filter(([, pillarIndex]) => pillarIndex !== undefined)
      .map(([number]) => number),
  )

  const getPillarNumbers = (pillarIndex = currentPillarIndex.value) => {
    if (pillarIndex === undefined) return []

    if (pillarIndex === 0) return specialPillarNumbers.value.map((n) => n)

    const selectedNumbers = pillarNumbersMap.value[pillarIndex]?.map((n) => Number(n)) ?? []
    return Array.from(selectedNumbers).sort((a, b) => a - b)
  }

  const getFirstEmptyPillarIndex = (maxPillarIndex: number) => {
    for (let i = 0; i < maxPillarIndex; i++) {
      if (getPillarNumbers(i).length === 0) return i
    }
    return -1
  }

  /**
   * 找到是否在連續球柱內有空球柱，若有則回傳 pillarIndex，否則回傳 -1
   */
  const findEmptyPillarInRange = (pillarIndex: number) => {
    if (pillarIndex === 0) return -1

    for (let i = 0; i < pillarIndex; i++) {
      if (getPillarNumbers(i).length === 0) return i
    }

    return -1
  }

  // 目前球柱是否連續有球號
  const isPillarsContinuous = computed(() => {
    const biggestPillarIndex = Math.max(...Object.values(generalPillarMap.value))
    return findEmptyPillarInRange(biggestPillarIndex) < 0
  })

  /** 重置選柱狀態 */
  const resetCurrentPillarIndex = () => {
    currentPillarIndex.value = undefined
  }

  const setCurrentPillarIndex = (pillarIndex: number) => {
    // 若前面有球柱為空則無法切換
    if (findEmptyPillarInRange(pillarIndex) > -1) return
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

    if (pillarIndex === 0) {
      specialPillarNumbers.value.includes(number)
        ? specialPillarNumbers.value.splice(specialPillarNumbers.value.indexOf(number), 1)
        : specialPillarNumbers.value.push(number)
      return
    }

    // 如果球號沒有柱號就新增
    if (generalPillarMap.value[number] === undefined) generalPillarMap.value[number] = pillarIndex
    // 如果球號有當前柱號就刪除
    else if (generalPillarMap.value[number] === pillarIndex) delete generalPillarMap.value[number]
    // 有其他柱號則忽略
  }

  const addPillarNumbers = (numbers: number[], pillarIndex = currentPillarIndex.value) => {
    if (pillarIndex === undefined) return

    if (pillarIndex === 0) {
      specialPillarNumbers.value.push(...numbers)
      return
    }

    numbers.forEach((num) => {
      // 如果球號沒有柱號就新增
      if (generalPillarMap.value[num] === undefined) generalPillarMap.value[num] = pillarIndex
    })
  }

  const clearPillarNumbers = (pillarIndex = currentPillarIndex.value) => {
    if (pillarIndex === undefined) return
    if (pillarIndex === 0) specialPillarNumbers.value = []
    pillarNumbersMap.value[pillarIndex]?.forEach((n) => delete generalPillarMap.value[n])
  }

  const clearAllPillarsNumbers = () => {
    specialPillarNumbers.value = []
    generalPillarMap.value = {}
  }

  return {
    pillarCount,
    currentPillarIndex,
    hasCurrentPillar,
    specialPillarNumbers,
    generalPillarMap,
    pillarNumbersMap,
    pillarNumbersSets,
    selectedGeneralPillarNumbers,
    isPillarsContinuous,
    getPillarNumbers,
    getFirstEmptyPillarIndex,
    findEmptyPillarInRange,
    resetCurrentPillarIndex,
    setCurrentPillarIndex,
    isSamePillarNumbers,
    togglePillarNumber,
    addPillarNumbers,
    clearPillarNumbers,
    clearAllPillarsNumbers,
  }
}
