<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'

import { useBetUiEvents } from '@/composables'
import { useDuoxuanPlayStore, useBetStore } from '@/stores'
import { type DuoxuanBetReqMsg } from '@/types'
import { padLeadingZero } from '@/utils/numbers'
import { DUOXUAN_MAX_NUMS } from '@/utils/constants'

import BetActions from '@/components/BetActions'
import DuoxuanBetResultModal from './DuoxuanBetResultModal.vue'
import DuoxuanBetAmountInput from './DuoxuanBetAmountInput.vue'

const betResultModalRef = ref<InstanceType<typeof DuoxuanBetResultModal> | null>(null)

const betStore = useBetStore()
const selfPlayStore = useDuoxuanPlayStore()
const betReqMsg = ref<DuoxuanBetReqMsg>()

const { bindBetUiEvents } = useBetUiEvents({
  betConfirmModal: betResultModalRef,
  betErrorModal: ref(null),
})

const handleTestConfirmBet = () => {
  // TODO remove any
  betReqMsg.value = betStore.postBetsToWs({ isTest: true }) as any
  betReqMsg.value?.data.orders.length && betResultModalRef.value?.showModal()
}

const handleConfirmBet = () => {
  betStore.postBetsToWs()
}

const handleDismissBet = () => {
  betResultModalRef.value?.close()
  betStore.updateConfirmBetLoading(false)
}

const isPlaceBetDisabled = computed(() => {
  return selfPlayStore.selectedNumbersSet.size > DUOXUAN_MAX_NUMS[selfPlayStore.currentDuoxuanId]
})

onMounted(() => {
  bindBetUiEvents()
})
</script>
<template>
  <div class="flex w-[250px] flex-col font-noto-sans-tc text-txt-base">
    <!-- Title bar -->
    <div class="flex items-center rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
      <div class="text-[14px] font-[700] leading-[23px] text-white">
        {{ $t(`duoxuanPlay.${selfPlayStore.currentDuoxuanId}`) }} -
        <span class="text-main-700">{{ $t('duoxuanBetDashboard.fuxuanBet') }}</span>
      </div>
    </div>

    <!-- Inputs -->
    <div class="flex-1 overflow-y-auto border-b bg-white py-[3px] text-lg text-wave-blue">
      <div
        class="rounded-[3px] bg-[#FFEDEE] text-center text-[13px] font-medium leading-[29px] text-txt-attention"
      >
        {{
          $t('duoxuanBetDashboard.onceMaxNumberSelection', {
            count: DUOXUAN_MAX_NUMS[selfPlayStore.currentDuoxuanId],
          })
        }}
      </div>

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
      <div>
        <span class="font-bold">{{ $t('duoxuanBetDashboard.ballCount') }}</span>
        <span class="mx-1 text-txt-base">|</span>
        <span class="mr-1 font-bold text-[#83B4FF]">{{
          selfPlayStore.selectedNumbersSet.size
        }}</span>
        <span class="font-bold">{{ $t('duoxuanBetDashboard.ball') }}</span>
      </div>

      <div class="flex-1"></div>

      <div>
        <span class="font-bold">{{ $t('duoxuanBetDashboard.pengCount') }}</span>
        <span class="mx-1 text-txt-base">|</span>
        <span class="mr-1 font-bold text-main-400">{{ selfPlayStore.duoxuanBetCount }}</span>
        <span class="font-bold">{{ $t('duoxuanBetDashboard.peng') }}</span>
      </div>
    </div>

    <!-- Buttons -->
    <div
      class="flex flex-col items-center justify-center gap-[15px] rounded-b-[20px] bg-bw-100 px-[10px] py-[8px]"
    >
      <DuoxuanBetAmountInput />

      <BetActions
        @clearAll="selfPlayStore.resetNumberPickers()"
        @placeBet="handleTestConfirmBet"
        clearAllClass="w-[102px]"
        placeBetClass="w-[102px]"
        :disablePlaceBet="isPlaceBetDisabled"
      />
    </div>

    <DuoxuanBetResultModal
      ref="betResultModalRef"
      :bet-req-msg="betReqMsg"
      :show-confirm-loading="betStore.isConfirmBetLoading"
      @confirm="handleConfirmBet"
      @dismiss="handleDismissBet"
    />
  </div>
</template>
