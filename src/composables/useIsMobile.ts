import { ref, onMounted, onUnmounted } from 'vue'

export function useIsMobile(breakpoint: number = 768) {
  const isMobile = ref(false)

  const checkMobile = () => {
    isMobile.value =
      window.innerWidth < breakpoint ||
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
  }

  onMounted(() => {
    checkMobile()
    window.addEventListener('resize', checkMobile)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', checkMobile)
  })

  return { isMobile }
}
