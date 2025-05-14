import { computed, ref } from 'vue'

// FIXME: Separate the use case for number and symbol, then remove this composable
export const useSelectedNumbersLegacy = () => {
  const selectedNumbersSet = ref(new Set<number>())
  const selectedSymbolsSet = ref(new Set<string>())

  const sortedSelectedNumbers = computed(() =>
    Array.from(selectedNumbersSet.value).sort((a, b) => a - b),
  )

  const sortedSelectedSymbols = computed(() =>
    Array.from(selectedSymbolsSet.value).sort((a, b) => a.length - b.length),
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

  const toggleSelectedSymbol = (symbol: string) => {
    if (selectedSymbolsSet.value.has(symbol)) {
      selectedSymbolsSet.value.delete(symbol)
    } else {
      selectedSymbolsSet.value.add(symbol)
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

  const clearSelectedSymbols = (symbols?: string[]) => {
    if (!symbols) {
      selectedSymbolsSet.value.clear()
    } else {
      symbols.forEach((symbol) => selectedSymbolsSet.value.delete(symbol))
    }
  }

  return {
    selectedNumbersSet,
    sortedSelectedNumbers,
    sortedSelectedSymbols,
    hasSelectedNumbers,
    isSameSelectedNumbers,
    clearSelectedNumbers,
    toggleSelectedNumber,
    addSelectedNumbers,
    selectedSymbolsSet,
    toggleSelectedSymbol,
    clearSelectedSymbols,
  }
}
