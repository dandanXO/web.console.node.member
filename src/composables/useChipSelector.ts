import { ref, onMounted, onUnmounted, type Ref } from 'vue'

export function useChipSelector(
  inputRef: Ref<HTMLInputElement | undefined>,
  selectorRef: Ref<HTMLElement | null>,
  onChipClick: (chip: number) => void,
) {
  const isSelectorOpen = ref(false)

  const showChipSelector = () => {
    isSelectorOpen.value = true
  }

  const handleChipClick = (chip: number) => {
    onChipClick(chip)
  }

  const handleClickOutside = (event: MouseEvent) => {
    const target = event.target as Node
    const isInputClicked = inputRef.value === target || inputRef.value?.contains(target)
    const isDropdownClicked =
      selectorRef.value instanceof HTMLElement && selectorRef.value.contains(target)

    if (!isInputClicked && !isDropdownClicked) {
      isSelectorOpen.value = false
    }
  }

  onMounted(() => {
    // Register click outside listener only when inputRef and dropdownRef are available
    if (inputRef.value && selectorRef.value) {
      document.addEventListener('click', handleClickOutside)
    }
  })

  onUnmounted(() => {
    if (inputRef.value && selectorRef.value) {
      document.removeEventListener('click', handleClickOutside)
    }
  })

  return {
    isSelectorOpen,
    showChipSelector,
    handleChipClick,
  }
}
