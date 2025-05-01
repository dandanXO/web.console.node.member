import { TYPE as ToastType, useToast } from 'vue-toastification'
import type { ToastOptions } from 'vue-toastification/dist/types/types'
import { useI18n } from 'vue-i18n'
import { getErrorMessageKey, ErrorMessages } from '@/utils/error'

interface ShowToastParams {
  code: number | string | undefined | null
  undefinedErrorFallbackMessage?: string
  options?: ToastOptions
}

/**
 * 當後端回傳錯誤代碼時，優先使用錯誤代碼對應的錯誤訊息，若無對應錯誤訊息則使用 fallback 訊息
 */
export function useFallbackToast() {
  const toast = useToast()
  const { t } = useI18n()

  const showErrorToast = ({
    code,
    undefinedErrorFallbackMessage,
    options = {
      timeout: false,
      closeOnClick: true,
    },
  }: ShowToastParams) => {
    const errorKey = getErrorMessageKey(code)
    const message =
      errorKey === ErrorMessages['-1'] && undefinedErrorFallbackMessage
        ? undefinedErrorFallbackMessage
        : `${t(`errorCode.${errorKey}`)} (${code})`

    toast(message, {
      type: ToastType.ERROR,
      ...options,
    })
  }

  return {
    showErrorToast,
  }
}
