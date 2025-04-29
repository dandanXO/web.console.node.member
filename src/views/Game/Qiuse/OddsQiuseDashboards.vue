<script setup lang="ts">
import { ref, onBeforeUnmount, onMounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'

import { useSocketStore, useGameStore, useQiusePlayStore } from '@/stores'
import { type SocketResponseData, ErrorCode, type Order } from '@/types'
import { useIsComponentActive } from '@/composables'
import { isErrorCodeWithinSeries } from '@/utils/error'
import QiusePickerDashboard from './QiusePickerDashboard.vue'
import QiuseCategoryBoard from './QiuseCategoryBoard.vue'
import QiuseBetConfirmModal from './QiuseBetConfirmModal.vue'
import QiuseBetErrorModal from './QiuseBetErrorModal.vue'

const { t } = useI18n()
const { isComponentActive } = useIsComponentActive()
const socketStore = useSocketStore()
const toast = useToast()
const gameStore = useGameStore()
const selfPlayStore = useQiusePlayStore()

const showConfirmLoading = ref(false)
const betConfirmModal = ref<InstanceType<typeof QiuseBetConfirmModal> | null>(null)
const betErrorModal = ref<InstanceType<typeof QiuseBetErrorModal> | null>(null)
const { clearQiuseBets } = gameStore

const bindEvents = () => {
  socketStore.on('RSP.POST.bet', (data: SocketResponseData<{ test: boolean; orders: Order[] }>) => {
    if (!isComponentActive.value) return

    if (data.msg.test) {
      if (data.err === ErrorCode.success) {
        betConfirmModal.value?.showModal()
      } else if (isErrorCodeWithinSeries(data.err, ErrorCode.bet)) {
        betErrorModal.value?.showModal()
      } else {
        toast.error(t('shuangmianDashboard.betFailed'))
      }
    } else {
      if (data.err === ErrorCode.success) {
        toast.success(t('shuangmianDashboard.betSuccess'))
        betConfirmModal.value?.close()
      } else {
        toast.error(t('shuangmianDashboard.betFailed'))
      }
      showConfirmLoading.value = false
    }
  })
}

onBeforeUnmount(() => {
  clearQiuseBets()
})

onMounted(() => {
  bindEvents()
})

const handleConfirmBet = () => {
  showConfirmLoading.value = true
  gameStore.postCurrentQiuseBetsToWs({
    ballIndex: selfPlayStore.ballIndex,
  })
}

const tabIndexModel = computed({
  get: () => selfPlayStore.ballIndex,
  set: (newNumber: number) => selfPlayStore.updateBallIndex(newNumber),
})

const handleCancelBet = () => {
  betConfirmModal.value?.close()
  showConfirmLoading.value = false
}
</script>
<template>
  <div class="flex flex-1 justify-start gap-2 2xl:justify-center">
    <!-- 選號模組 -->
    <QiusePickerDashboard v-model:tabIndex="tabIndexModel" />

    <!-- 下注模組 -->
    <QiuseCategoryBoard :tabIndex="selfPlayStore.ballIndex" />

    <!-- Placeholder element, 用以補足 overflow: scroll padding-right 空間 -->
    <div class="after:content=[' '] divider h-full min-w-[15px]"></div>

    <QiuseBetConfirmModal
      ref="betConfirmModal"
      :show-confirm-loading="showConfirmLoading"
      :on-confirm="handleConfirmBet"
      :on-cancel="handleCancelBet"
    />
    <QiuseBetErrorModal ref="betErrorModal" />
  </div>
</template>
