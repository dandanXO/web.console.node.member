import { ref, onMounted, onUnmounted } from 'vue'

export function useIsMobile(breakpoint: number = 768) {
  const isMobile = ref(false)

  const checkMobile = () => {
    const isIPad = /iPad|Macintosh.*Touch/i.test(navigator.userAgent)

    isMobile.value =
      window.innerWidth < breakpoint ||
      isIPad ||
      /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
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
