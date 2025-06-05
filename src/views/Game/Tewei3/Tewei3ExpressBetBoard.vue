<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'

import { useBetStore, useGameStore, useSocketStore, useTewei3PlayStore } from '@/stores'
import { type SocketResponseData, type Order, ErrorCode } from '@/types'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { padLeadingZero } from '@/utils/numbers'
import { useIsComponentActive, useFallbackToast } from '@/composables'
import BetActions from '@/components/BetActions'
import DanmaBetConfirmModal from '../DanmaBetConfirmModal.vue'
import DanmaBetErrorModal from '../DanmaBetErrorModal.vue'
import Tewei3BetAmountInput from './Tewei3BetAmountInput.vue'

const toast = useToast()
const { t } = useI18n()
const { isComponentActive } = useIsComponentActive()
const { showErrorToast } = useFallbackToast()

const gameStore = useGameStore()
const socketStore = useSocketStore()
const betStore = useBetStore()
const selfPlayStore = useTewei3PlayStore()

const betConfirmModal = ref<InstanceType<typeof DanmaBetConfirmModal> | null>(null)
const betErrorModal = ref<InstanceType<typeof DanmaBetErrorModal> | null>(null)

const handleClearNumberPickers = () => {
  selfPlayStore.resetNumberPickers()
}

const handleTestConfirmBet = () => {
  betStore.postBetsToWs({ isTest: true })
}

const handleConfirmBet = () => {
  betStore.postBetsToWs()
}

const handleCancelBet = () => {
  betConfirmModal.value?.close()
  betStore.updateConfirmBetLoading(false)
}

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
    }
  })
}

onMounted(() => {
  bindEvents()
})
</script>
<template>
  <div class="flex w-[250px] flex-col font-noto-sans-tc text-txt-base">
    <div class="flex items-center rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
      <div class="text-[14px] font-[700] leading-[23px] text-white">
        {{ $t('tewei3.expressBet') }}
      </div>
    </div>

    <div
      class="h-[458px] max-h-[458px] flex-1 overflow-y-auto border-b bg-white py-[3px] text-lg text-wave-blue"
    >
      <div class="flex flex-wrap px-[10px] py-[5px]">
        <div v-for="(number, index) in selfPlayStore.sortedSelectedNumbers" :key="number">
          <span class="font-bold">{{ padLeadingZero(number, 3) }}</span>
          <span v-if="index < gameStore.selectedNumbersSet.size - 1">,</span>
        </div>
      </div>
    </div>

    <div
      class="flex h-[27px] items-center justify-end bg-[#494949] px-[6px] text-[13px] text-white"
    >
      <span class="font-bold">{{ $t('tewei3.betCount') }}</span>
      <span class="mx-1 text-txt-base">|</span>
      <span class="mr-1 font-bold text-[#83B4FF]">{{ gameStore.selectedNumbersSet.size }}</span>
      <span class="font-bold">{{ $t('tewei3.bet') }}</span>
    </div>

    <div
      class="flex flex-col items-center justify-center gap-[15px] rounded-b-[20px] bg-bw-100 px-[10px] py-[8px]"
    >
      <Tewei3BetAmountInput />
      <BetActions @clearAll="handleClearNumberPickers" @placeBet="handleTestConfirmBet" />
    </div>

    <DanmaBetConfirmModal
      ref="betConfirmModal"
      :show-confirm-loading="betStore.isConfirmBetLoading"
      :on-confirm="handleConfirmBet"
      :on-cancel="handleCancelBet"
    />

    <DanmaBetErrorModal ref="betErrorModal" />
  </div>
</template>
