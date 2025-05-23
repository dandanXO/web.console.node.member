<script setup lang="ts">
import { ref, onBeforeUnmount, onMounted, computed } from 'vue'

import { useQiusePlayStore, useBetStore } from '@/stores'
import { useBetUiEvents } from '@/composables'
import QiusePickerDashboard from './QiusePickerDashboard.vue'
import QiuseCategoryBoard from './QiuseCategoryBoard.vue'
import DanmaBetConfirmModal from '../DanmaBetConfirmModal.vue'
import DanmaBetErrorModal from '../DanmaBetErrorModal.vue'

const selfPlayStore = useQiusePlayStore()
const betStore = useBetStore()

const betConfirmModal = ref<InstanceType<typeof DanmaBetConfirmModal> | null>(null)
const betErrorModal = ref<InstanceType<typeof DanmaBetErrorModal> | null>(null)

const { bindBetUiEvents } = useBetUiEvents({
  betConfirmModal,
  betErrorModal,
})

onBeforeUnmount(() => {
  betStore.clearDanmaBetsMap()
})

onMounted(() => {
  bindBetUiEvents()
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
