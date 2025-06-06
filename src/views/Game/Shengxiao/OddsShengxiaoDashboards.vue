<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useToast } from 'vue-toastification'
import { useI18n } from 'vue-i18n'

import { useIsComponentActive, useFallbackToast } from '@/composables'
import ScrollArea from '@/components/ScrollArea'
import ShengxiaoBetResultModal from './ShengxiaoBetResultModal.vue'
import { useGameStore, useSocketStore } from '@/stores'
import { type ShengxiaoBetReqMsg, type ShengxiaoBetRspData, ErrorCode } from '@/types'
import { isErrorCodeWithinSeries } from '@/utils/error'
import ShengxiaoPickerDashboard from './ShengxiaoPickerDashboard.vue'
import ShengxiaoExpressBetBoard from './ShengxiaoExpressBetBoard.vue'

const { isComponentActive } = useIsComponentActive()
const { showErrorToast } = useFallbackToast()
const toast = useToast()
const { t } = useI18n()

const gameStore = useGameStore()
const socketStore = useSocketStore()

const betResultModalRef = ref<InstanceType<typeof ShengxiaoBetResultModal> | null>(null)
const betReqMsg = ref<ShengxiaoBetReqMsg>()

const handleConfirmBet = () => {
  // TODO: 實作WS
}

const bindEvents = () => {
  socketStore.on('RSP.POST.bet', (data: ShengxiaoBetRspData) => {
    if (!isComponentActive.value) return

    if (data.msg.test) {
      // 測試單
      const isSuccess = data.err === ErrorCode.success
      const isBetError = isErrorCodeWithinSeries(data.err, ErrorCode.bet)
      if (isSuccess || isBetError) {
        betResultModalRef.value?.addRspData(data)
      } else {
        showErrorToast({
          code: data.msg.code || data.err,
        })
      }
    } else {
      if (data.err === ErrorCode.success) {
        toast.success(t('shuangmianDashboard.betSuccess'))
        betResultModalRef.value?.close()
        // TODO: 實作於 self custody play store
        // gameStore.resetNumberPickers()
      } else {
        showErrorToast({
          code: data.msg.code || data.err,
        })
      }
    }
  })
}

watch(
  () => [gameStore.currentShengxiaoShuangmianId, gameStore.currentShengxiaoTemaId],
  () => {
    // TODO: 實作於 self custody play store
    // gameStore.resetNumberPickers()
  },
  { immediate: true },
)

onMounted(() => {
  bindEvents()
})
</script>
<template>
  <ScrollArea class="w-full">
    <div class="flex min-w-[1200px] flex-1 justify-start gap-2.5 xl:justify-center">
      <!-- 選號模組 -->
      <ShengxiaoPickerDashboard />
      <!-- 投注模組 -->
      <ShengxiaoExpressBetBoard />

      <!-- Placeholder element, 用以補足 overflow: scroll padding-right 空間 -->
      <div class="after:content=[' '] divider h-full min-w-[15px] xl:hidden"></div>
    </div>
  </ScrollArea>

  <ShengxiaoBetResultModal
    ref="betResultModalRef"
    :bet-req-msg="betReqMsg"
    :on-confirm="handleConfirmBet"
    :on-cancel="() => betResultModalRef?.close()"
  />
</template>
