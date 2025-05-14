import { computed, ref } from 'vue'

// TODO: move to self custody store's folder (SL-955)
export const useSelectedSymbols = () => {
  const selectedSymbolsSet = ref(new Set<string>())

  const sortedSelectedSymbols = computed(() =>
    Array.from(selectedSymbolsSet.value).sort((a, b) => a.length - b.length),
  )

  const toggleSelectedSymbol = (symbol: string) => {
    if (selectedSymbolsSet.value.has(symbol)) {
      selectedSymbolsSet.value.delete(symbol)
    } else {
      selectedSymbolsSet.value.add(symbol)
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
    sortedSelectedSymbols,
    selectedSymbolsSet,
    toggleSelectedSymbol,
    clearSelectedSymbols,
  }
}
