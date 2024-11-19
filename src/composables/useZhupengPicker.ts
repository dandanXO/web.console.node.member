import { computed, ref } from 'vue'

export const useZhupengPicker = () => {
  const currentPillarIndex = ref(0)

  // 以球號為 key，標記其柱號 (使用 map 快速 toggle)
  const numberPillarMap = ref<Record<string, number>>({})

  const getPillarNumbers = (pillarIndex: number) => {
    const pillarEntries = Object.entries(numberPillarMap.value).filter(([, p]) => p === pillarIndex)
    const selectedNumbers = pillarEntries.map(([n]) => Number(n))
    return Array.from(selectedNumbers).sort((a, b) => a - b)
  }

  const checkAnyEmptyPrevPillar = (pillarIndex: number) => {
    if (pillarIndex === 0) return false

    for (let i = 0; i < pillarIndex; i++) {
      if (getPillarNumbers(i).length === 0) return true
    }

    return false
  }

  // 目前球柱是否連續有球號
  const isPillarsContinuous = computed(() => {
    const biggestPillarIndex = Math.max(...Object.values(numberPillarMap.value))
    console.log(biggestPillarIndex, !checkAnyEmptyPrevPillar(biggestPillarIndex))
    return !checkAnyEmptyPrevPillar(biggestPillarIndex)
  })

  const setCurrentPillarIndex = (pillarIndex: number) => {
    // 若前面有球柱為空則無法切換
    if (checkAnyEmptyPrevPillar(pillarIndex)) return
    currentPillarIndex.value = pillarIndex
  }

  const togglePillarNumber = (number: number, pillarIndex = currentPillarIndex.value) => {
    // 如果球號沒有柱號就新增
    if (numberPillarMap.value[number] === undefined) numberPillarMap.value[number] = pillarIndex
    // 如果球號有當前柱號就刪除
    else if (numberPillarMap.value[number] === pillarIndex) delete numberPillarMap.value[number]
    // 有其他柱號則忽略
  }

  const clearPillarNumbers = (pillarIndex: number) => {
    const pillarEntries = Object.entries(numberPillarMap.value).filter(([, p]) => p === pillarIndex)
    pillarEntries.forEach(([n]) => delete numberPillarMap.value[n])
  }

  const clearAllPillarsNumbers = () => {
    numberPillarMap.value = {}
  }

  return {
    currentPillarIndex,
    numberPillarMap,
    isPillarsContinuous,
    getPillarNumbers,
    checkAnyEmptyPrevPillar,
    setCurrentPillarIndex,
    togglePillarNumber,
    clearPillarNumbers,
    clearAllPillarsNumbers,
  }
}
