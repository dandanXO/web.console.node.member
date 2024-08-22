import { ref, onMounted, onBeforeUnmount } from 'vue'

export const useIsComponentActive = () => {
  const isComponentActive = ref(false)

  onMounted(() => {
    isComponentActive.value = true
  })

  onBeforeUnmount(() => {
    isComponentActive.value = false
  })

  return {
    isComponentActive,
  }
}
