import { type Ref } from 'vue'
import { useToast } from 'vue-toastification'
import { useI18n } from 'vue-i18n'

import { useSocketStore, useBetStore } from '@/stores'
import { type SocketResponseData, type Order, ErrorCode } from '@/types'
import { useIsComponentActive, useFallbackToast } from '@/composables'
import { isErrorCodeWithinSeries } from '@/utils/error'
import DanmaBetConfirmModal from '@/views/Game/DanmaBetConfirmModal.vue'
import DanmaBetErrorModal from '@/views/Game/DanmaBetErrorModal.vue'

interface BetConfirmModal {
  showModal: () => void
  close: () => void
}

interface BetErrorModal {
  showModal: () => void
}

interface UseBetEventsOptions {
  betConfirmModal: Ref<BetConfirmModal | InstanceType<typeof DanmaBetConfirmModal> | null>
  betErrorModal: Ref<BetErrorModal | InstanceType<typeof DanmaBetErrorModal> | null>
  successMessageKey?: string
  isOrderValid?: (orders: Order[]) => boolean
  onPostBetSuccess?: () => void
}

export const useBetUiEvents = ({
  betConfirmModal,
  betErrorModal,
  successMessageKey = 'shuangmianDashboard.betSuccess',
  isOrderValid = () => true,
  onPostBetSuccess,
}: UseBetEventsOptions) => {
  const socketStore = useSocketStore()
  const betStore = useBetStore()

  const { t } = useI18n()
  const toast = useToast()

  const { isComponentActive } = useIsComponentActive()
  const { showErrorToast } = useFallbackToast()

  const bindBetUiEvents = () => {
    socketStore.on(
      'RSP.POST.bet',
      (data: SocketResponseData<{ test: boolean; orders: Order[] }>) => {
        if (!isComponentActive.value) return

        /**
         * Check if the bet response is for this component.
         *
         * e.g. 全車一般玩法的 03.99 RSP 與 全車雙面玩法的 03.99 RSP 在不同 dashboard 進行監聽
         */
        if (!isOrderValid(data.msg.orders)) return

        if (data.msg.test) {
          if (data.err === ErrorCode.success) {
            // 檢查是否有 addRspData 方法，如果有就使用它，否則使用 showModal
            if (betConfirmModal.value && 'addRspData' in betConfirmModal.value) {
              ;(betConfirmModal.value as any).addRspData(data)
            } else {
              betConfirmModal.value?.showModal()
            }
          } else if (isErrorCodeWithinSeries(data.err, ErrorCode.bet)) {
            // 錯誤情況也檢查 addRspData
            if (betConfirmModal.value && 'addRspData' in betConfirmModal.value) {
              ;(betConfirmModal.value as any).addRspData(data)
            } else {
              betErrorModal.value?.showModal()
            }
          } else {
            showErrorToast({
              code: data.msg.code || data.err,
            })
          }
        } else {
          if (data.err === ErrorCode.success) {
            toast.success(t(successMessageKey))
            betConfirmModal.value?.close()
            onPostBetSuccess?.()
          } else {
            showErrorToast({
              code: data.msg.code || data.err,
            })
          }

          // TODO: remove this after MR !135
          betStore.updateConfirmBetLoading(false)
        }
      },
    )
  }

  return {
    bindBetUiEvents,
  }
}

// Mobile 端的 BetUiEvents
interface UseMobileBetEventsOptions {
  // 回調模式（傳統 Mobile 組件）
  onTestBetSuccess?: () => void
  onTestBetError?: () => void

  // Result Modal 模式（Xingpeng/Tiandipeng 等特殊組件）
  betResultModal?: Ref<any>

  // 通用選項
  successMessageKey?: string
  isOrderValid?: (orders: Order[]) => boolean
  onPostBetSuccess?: () => void
}

export const useMobileBetUiEvents = ({
  onTestBetSuccess,
  onTestBetError,
  betResultModal,
  successMessageKey = 'shuangmianDashboard.betSuccess',
  onPostBetSuccess,
}: UseMobileBetEventsOptions) => {
  const socketStore = useSocketStore()
  const betStore = useBetStore()

  const { t } = useI18n()
  const toast = useToast()

  const { isComponentActive } = useIsComponentActive()
  const { showErrorToast } = useFallbackToast()

  // 檢測模式：回調模式 vs Result Modal 模式
  const isCallbackMode = onTestBetSuccess && onTestBetError
  const isResultModalMode = betResultModal

  const bindMobileBetUiEvents = () => {
    socketStore.on(
      'RSP.POST.bet',
      (data: SocketResponseData<{ test: boolean; orders: Order[] }>) => {
        if (!isComponentActive.value) return

        if (data.msg.test) {
          // 測試單
          if (data.err === ErrorCode.success) {
            if (isResultModalMode) {
              betResultModal!.value?.addRspData(data)
            } else if (isCallbackMode) {
              onTestBetSuccess!()
            }
          } else if (isErrorCodeWithinSeries(data.err, ErrorCode.bet)) {
            if (isResultModalMode) {
              betResultModal!.value?.addRspData(data)
            } else if (isCallbackMode) {
              onTestBetError!()
            }
          } else {
            showErrorToast({ code: data.msg.code || data.err })
          }
        } else {
          // 正式單
          if (data.err === ErrorCode.success) {
            toast.success(t(successMessageKey))
            onPostBetSuccess?.()
          } else {
            showErrorToast({ code: data.msg.code || data.err })
          }

          betStore.updateConfirmBetLoading(false)
        }
      },
    )
  }

  return {
    bindMobileBetUiEvents,
  }
}
