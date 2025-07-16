<script setup lang="ts">
import { ref, onMounted } from 'vue'

import { useBetStore, useTaihaoPlayStore } from '@/stores'
import { padLeadingZero } from '@/utils/numbers'
import { useBetUiEvents } from '@/composables'
import BetActions from '@/components/BetActions'
import DanmaBetConfirmModal from '../DanmaBetConfirmModal.vue'
import DanmaBetErrorModal from '../DanmaBetErrorModal.vue'
import TaihaoBetAmountInput from './TaihaoBetAmountInput.vue'

const betStore = useBetStore()
const selfPlayStore = useTaihaoPlayStore()

const betConfirmModal = ref<InstanceType<typeof DanmaBetConfirmModal> | null>(null)
const betErrorModal = ref<InstanceType<typeof DanmaBetErrorModal> | null>(null)

const { bindBetUiEvents } = useBetUiEvents({
  betConfirmModal,
  betErrorModal,
})

const handleClearNumberPickers = () => {
  selfPlayStore.resetNumberPickers()
}

const handleTestConfirmBet = () => {
  betStore.postBetsToWs({ isTest: true })
}

const handleConfirmBet = () => {
  betStore.postBetsToWs()
}

const handleDismissBet = () => {
  betConfirmModal.value?.close()
  betStore.updateConfirmBetLoading(false)
}

onMounted(() => {
  bindBetUiEvents()
})
</script>
<template>
  <div class="flex w-[250px] flex-col font-noto-sans-tc text-txt-base">
    <!-- Title bar -->
    <div class="flex items-center rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
      <div class="text-[14px] font-[700] leading-[23px] text-white">
        {{ $t('taihaoBetDashboard.expressOrder') }}
      </div>
    </div>

    <div class="flex-1 overflow-y-auto border-b bg-white py-[3px] text-lg text-wave-blue">
      <div class="flex flex-wrap px-[10px] py-[5px]">
        <div v-for="(number, index) in selfPlayStore.sortedSelectedNumbers" :key="number">
          <span class="font-bold">{{ padLeadingZero(number, 2) }}</span>
          <span v-if="index < selfPlayStore.selectedNumbersSet.size - 1" class="mr-1">,</span>
        </div>
      </div>
    </div>

    <div
      class="flex h-[27px] items-center justify-end bg-[#494949] px-[6px] text-[13px] text-white"
    >
      <span class="font-bold">{{ $t('taihaoBetDashboard.number') }}</span>
      <span class="mx-1 text-txt-base">|</span>
      <span class="mr-1 font-bold text-[#83B4FF]">{{ selfPlayStore.selectedNumbersSet.size }}</span>
      <span class="font-bold">{{ $t('taihaoBetDashboard.count') }}</span>
    </div>

    <!-- Buttons -->
    <div
      class="flex flex-col items-center justify-center gap-[15px] rounded-b-[20px] bg-bw-100 px-[10px] py-[8px]"
    >
      <TaihaoBetAmountInput />

      <BetActions
        @clearAll="handleClearNumberPickers"
        @placeBet="handleTestConfirmBet"
        clearAllClass="w-[102px]"
        placeBetClass="w-[102px]"
      />
    </div>

    <DanmaBetConfirmModal
      ref="betConfirmModal"
      :show-confirm-loading="betStore.isConfirmBetLoading"
      @confirm="handleConfirmBet"
      @dismiss="handleDismissBet"
    />

    <DanmaBetErrorModal ref="betErrorModal" />
  </div>
</template>
