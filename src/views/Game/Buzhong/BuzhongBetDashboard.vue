<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ref, onMounted } from 'vue'
import { useToast } from 'vue-toastification'

import { useIsComponentActive } from '@/composables'
import { useGameStore, useSocketStore } from '@/stores'
import { type SocketResponseData, type Order, ErrorCode } from '@/types'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { padLeadingZero } from '@/utils/numbers'
import BetActions from '@/components/BetActions'
import BetConfirmModal from '../BetConfirmModal.vue'
import BetErrorModal from '../BetErrorModal.vue'

const toast = useToast()
const { t } = useI18n()
const { isComponentActive } = useIsComponentActive()
const gameStore = useGameStore()
const socketStore = useSocketStore()

const betConfirmModal = ref<InstanceType<typeof BetConfirmModal> | null>(null)
const betErrorModal = ref<InstanceType<typeof BetErrorModal> | null>(null)

const handleClearNumberPickers = () => {
  gameStore.resetNumberPickers()
  gameStore.buzhongBetAmount = 0
}

const handleTestConfirmBet = () => {
  gameStore.postCurrentBetsToWs({ isTest: true })
}

const handleConfirmBet = () => {
  gameStore.postCurrentBetsToWs()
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
        toast.error(t('shuangmianDashboard.betFailed'))
      }
    } else {
      if (data.err === ErrorCode.success) {
        toast.success(t('shuangmianDashboard.betSuccess'))
        betConfirmModal.value?.close()
      } else {
        toast.error(t('shuangmianDashboard.betFailed'))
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
    <!-- Title bar -->
    <div class="flex items-center rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
      <div class="text-[14px] font-[700] leading-[23px] text-white">
        {{ $t(`buzhongPlays.${gameStore.currentBuzhongId}`) }} -
        <span class="text-main-700">{{ $t('shuangmianDashboard.multiSelectionBet') }}</span>
      </div>
    </div>

    <!-- Inputs -->
    <div class="flex-1 overflow-y-auto border-b bg-white py-[3px] text-lg text-wave-blue">
      <div
        class="rounded-[3px] bg-[#FFEDEE] text-center text-[13px] font-medium leading-[29px] text-txt-attention"
      >
        一次最多選擇8個號碼
      </div>

      <div class="flex flex-wrap px-[10px] py-[5px]">
        <div v-for="(number, index) in gameStore.sortedSelectedNumbers" :key="number">
          <span class="font-bold">{{ padLeadingZero(number, 2) }}</span>
          <span v-if="index < gameStore.selectedNumbersSet.size - 1" class="mr-1">,</span>
        </div>
      </div>
    </div>

    <!-- Buttons -->
    <div
      class="flex items-center justify-center gap-[5px] rounded-b-[20px] bg-bw-100 px-[10px] py-[8px]"
    >
      <BetActions @clearAll="handleClearNumberPickers" @placeBet="handleTestConfirmBet" />
    </div>

    <BetConfirmModal
      ref="betConfirmModal"
      :on-confirm="handleConfirmBet"
      :on-cancel="() => betConfirmModal?.close()"
    />

    <BetErrorModal ref="betErrorModal" />
  </div>
</template>
