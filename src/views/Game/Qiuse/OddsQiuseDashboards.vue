<script setup lang="ts">
import { ref, onBeforeUnmount, onMounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'

import { useSocketStore, useQiusePlayStore, useBetStore } from '@/stores'
import { type SocketResponseData, ErrorCode, type Order } from '@/types'
import { useIsComponentActive, useFallbackToast } from '@/composables'
import { isErrorCodeWithinSeries } from '@/utils/error'
import QiusePickerDashboard from './QiusePickerDashboard.vue'
import QiuseCategoryBoard from './QiuseCategoryBoard.vue'
import DanmaBetConfirmModal from '../DanmaBetConfirmModal.vue'
import DanmaBetErrorModal from '../DanmaBetErrorModal.vue'

const { t } = useI18n()
const { isComponentActive } = useIsComponentActive()
const { showErrorToast } = useFallbackToast()

const socketStore = useSocketStore()
const toast = useToast()
const selfPlayStore = useQiusePlayStore()
const betStore = useBetStore()

const betConfirmModal = ref<InstanceType<typeof DanmaBetConfirmModal> | null>(null)
const betErrorModal = ref<InstanceType<typeof DanmaBetErrorModal> | null>(null)

const bindEvents = () => {
  socketStore.on('RSP.POST.bet', (data: SocketResponseData<{ test: boolean; orders: Order[] }>) => {
    if (!isComponentActive.value) return

    if (data.msg.test) {
      if (data.err === ErrorCode.success) {
        betConfirmModal.value?.showModal()
      } else if (isErrorCodeWithinSeries(data.err, ErrorCode.bet)) {
        betErrorModal.value?.showModal()
      } else {
        showErrorToast({
          code: data.msg.code || data.err,
        })
      }
    } else {
      if (data.err === ErrorCode.success) {
        toast.success(t('shuangmianDashboard.betSuccess'))
        betConfirmModal.value?.close()
      } else {
        showErrorToast({
          code: data.msg.code || data.err,
        })
      }
      betStore.updateConfirmBetLoading(false)
    }
  })
}

onBeforeUnmount(() => {
  betStore.clearDanmaBetsMap()
})

onMounted(() => {
  bindEvents()
})

const handleConfirmBet = () => {
  betStore.postBetsToWs()
}

const tabIndexModel = computed({
  get: () => selfPlayStore.ballIndex,
  set: (newNumber: number) => selfPlayStore.updateBallIndex(newNumber),
})

const handleCancelBet = () => {
  betConfirmModal.value?.close()
  betStore.updateConfirmBetLoading(false)
}
</script>
<template>
  <div class="flex flex-1 justify-start gap-2 2xl:justify-center">
    <!-- 選號模組 -->
    <QiusePickerDashboard v-model:tabIndex="tabIndexModel" />

    <!-- 下注模組 -->
    <QiuseCategoryBoard />

    <!-- Placeholder element, 用以補足 overflow: scroll padding-right 空間 -->
    <div class="after:content=[' '] divider h-full min-w-[15px]"></div>

    <DanmaBetConfirmModal
      ref="betConfirmModal"
      :show-confirm-loading="betStore.isConfirmBetLoading"
      :on-confirm="handleConfirmBet"
      :on-cancel="handleCancelBet"
    />
    <DanmaBetErrorModal ref="betErrorModal" />
  </div>
</template>
