import { computed, ref } from 'vue'

// TODO: move to self custody store's folder (SL-955)
export const useSelectedNumbers = () => {
  const selectedNumbersSet = ref(new Set<number>())

  const sortedSelectedNumbers = computed(() =>
    Array.from(selectedNumbersSet.value).sort((a, b) => a - b),
  )

  const hasSelectedNumbers = (numbers: number[]) => {
    return numbers.every((num) => selectedNumbersSet.value.has(num))
  }

  const isSameSelectedNumbers = (numbers: number[]) => {
    const newNumbersSet = new Set(numbers)
    const isSameSize = selectedNumbersSet.value.size === newNumbersSet.size
    if (!isSameSize) return false

    const selectedNumbers = Array.from(selectedNumbersSet.value)
    const isSameNumbers = selectedNumbers.every((num) => newNumbersSet.has(num))
    return isSameNumbers
  }

  const toggleSelectedNumber = (num: number) => {
    if (selectedNumbersSet.value.has(num)) {
      selectedNumbersSet.value.delete(num)
    } else {
      selectedNumbersSet.value.add(num)
    }
  }

  const addSelectedNumbers = (selectedNumbers: number[]) => {
    selectedNumbers.forEach((num) => selectedNumbersSet.value.add(num))
  }

  const clearSelectedNumbers = (numbers?: number[]) => {
    if (!numbers) {
      selectedNumbersSet.value.clear()
    } else {
      numbers.forEach((num) => selectedNumbersSet.value.delete(num))
    }
  }

  return {
    selectedNumbersSet,
    sortedSelectedNumbers,
    hasSelectedNumbers,
    isSameSelectedNumbers,
    clearSelectedNumbers,
    toggleSelectedNumber,
    addSelectedNumbers,
  }
}
