import { useToast, POSITION } from 'vue-toastification'

export default function useGlobalToast() {
  const toastification = useToast()

  const showOverlay = () => {
    const container = document.querySelector('.Vue-Toastification__container')
    if (container) {
      container.classList.add('show-overlay')
    }
  }

  const hideOverlay = () => {
    const container = document.querySelector('.Vue-Toastification__container')
    if (container) {
      container.classList.remove('show-overlay')
    }
  }

  const customToast = (
    message: string,
    options?: {
      type: 'error' | 'success' | 'info' | 'warning'
    },
  ) => {
    const toastType = options?.type || 'error'

    showOverlay()

    toastification[toastType](message, {
      position: POSITION.BOTTOM_CENTER,
      toastClassName: `customized-toast customized-${toastType}-toast`,
      bodyClassName: `customized-toast-body customized-${toastType}-toast-body`,
      onClose: hideOverlay,
    })
  }

  const toast = {
    error: (message: string) => customToast(message, { type: 'error' }),
    success: (message: string) => customToast(message, { type: 'success' }),
    info: (message: string) => customToast(message, { type: 'info' }),
    warning: (message: string) => customToast(message, { type: 'warning' }),
  }

  return toast
}
