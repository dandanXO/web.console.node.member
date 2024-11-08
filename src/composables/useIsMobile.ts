import { ref, onMounted, onUnmounted } from 'vue'

export function useIsMobile(breakpoint: number = 768) {
  const isMobile = ref(false)

  const checkMobile = () => {
    // const isIPad =
    //   /iPad|Macintosh.*Touch/i.test(navigator.userAgent) ||
    //   /iPad|iPad.*Mobile/.test(navigator.userAgent) ||
    //   navigator.maxTouchPoints > 1

    isMobile.value =
      window.innerWidth < breakpoint ||
      /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
    // isIPad ||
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
