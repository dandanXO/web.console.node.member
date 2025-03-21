<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'
import { computed, ref, onMounted, watch } from 'vue'

import { useIsComponentActive } from '@/composables'
import { useGameStore, useSocketStore } from '@/stores'
import { type DuoxuanBetReqMsg, type DuoxuanBetRspData, ErrorCode } from '@/types'
import { getLianpengCount } from '@/utils/peng'
import { padLeadingZero } from '@/utils/numbers'
import { DUOXUAN_MAX_PENG } from '@/utils/constants'
import { isErrorCodeWithinSeries } from '@/utils/error'

import BetActions from '@/components/BetActions'
import DuoxuanBetResultModal from './DuoxuanBetResultModal.vue'
import DuoxuanBetAmountInput from './DuoxuanBetAmountInput.vue'

const betResultModalRef = ref<InstanceType<typeof DuoxuanBetResultModal> | null>(null)

const toast = useToast()
const { t } = useI18n()
const { isComponentActive } = useIsComponentActive()
const gameStore = useGameStore()
const socketStore = useSocketStore()
const betReqMsg = ref<DuoxuanBetReqMsg>()

const pengCount = computed(() => {
  const total = gameStore.selectedNumbersSet.size
  const selection = parseInt(gameStore.currentDuoxuanId.slice(2))
  return getLianpengCount(total, selection)
})

const handleTestConfirmBet = () => {
  betReqMsg.value = gameStore.postCurrentDuoxuanBetsToWs({ isTest: true })
  betReqMsg.value?.data.orders.length && betResultModalRef.value?.showModal()
}

const handleConfirmBet = () => {
  gameStore.postCurrentDuoxuanBetsToWs()
}

const bindEvents = () => {
  socketStore.on('RSP.POST.bet', (data: DuoxuanBetRspData) => {
    if (!isComponentActive.value) return

    if (data.msg.test) {
      // 測試單
      const isSuccess = data.err === ErrorCode.success
      const isBetError = isErrorCodeWithinSeries(data.err, ErrorCode.bet)
      if (isSuccess || isBetError) {
        betResultModalRef.value?.addRspData(data)
      } else {
        toast.error(t('shuangmianDashboard.betFailed'))
      }
    } else {
      if (data.err === ErrorCode.success) {
        toast.success(t('shuangmianDashboard.betSuccess'))
        betResultModalRef.value?.close()
        gameStore.resetNumberPickers()
      } else {
        toast.error(t('shuangmianDashboard.betFailed'))
      }
    }
  })
}

watch(
  () => gameStore.currentDuoxuanId,
  () => {
    gameStore.resetNumberPickers()
  },
  { immediate: true },
)

onMounted(() => {
  bindEvents()
})
</script>
<template>
  <div class="flex w-[250px] flex-col font-noto-sans-tc text-txt-base">
    <!-- Title bar -->
    <div class="flex items-center rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
      <div class="text-[14px] font-[700] leading-[23px] text-white">
        {{ $t(`duoxuanPlay.${gameStore.currentDuoxuanId}`) }} -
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
            count: DUOXUAN_MAX_PENG[gameStore.currentDuoxuanId],
          })
        }}
      </div>

      <div class="flex flex-wrap px-[10px] py-[5px]">
        <div v-for="(number, index) in gameStore.sortedSelectedNumbers" :key="number">
          <span class="font-bold">{{ padLeadingZero(number, 2) }}</span>
          <span v-if="index < gameStore.selectedNumbersSet.size - 1" class="mr-1">,</span>
        </div>
      </div>
    </div>

    <div
      class="flex h-[27px] items-center justify-end bg-[#494949] px-[6px] text-[13px] text-white"
    >
      <div>
        <span class="font-bold">{{ $t('duoxuanBetDashboard.ballCount') }}</span>
        <span class="mx-1 text-txt-base">|</span>
        <span class="mr-1 font-bold text-[#83B4FF]">{{ gameStore.selectedNumbersSet.size }}</span>
        <span class="font-bold">{{ $t('duoxuanBetDashboard.ball') }}</span>
      </div>

      <div class="flex-1"></div>

      <div>
        <span class="font-bold">{{ $t('duoxuanBetDashboard.pengCount') }}</span>
        <span class="mx-1 text-txt-base">|</span>
        <span class="mr-1 font-bold text-main-400">{{ pengCount }}</span>
        <span class="font-bold">{{ $t('duoxuanBetDashboard.peng') }}</span>
      </div>
    </div>

    <!-- Buttons -->
    <div
      class="flex flex-col items-center justify-center gap-[15px] rounded-b-[20px] bg-bw-100 px-[10px] py-[8px]"
    >
      <DuoxuanBetAmountInput />

      <BetActions
        @clearAll="gameStore.resetNumberPickers()"
        @placeBet="handleTestConfirmBet"
        clearAllClass="w-[102px]"
        placeBetClass="w-[102px]"
      />
    </div>

    <DuoxuanBetResultModal
      ref="betResultModalRef"
      :bet-req-msg="betReqMsg"
      :on-confirm="handleConfirmBet"
      :on-cancel="() => betResultModalRef?.close()"
    />
  </div>
</template>
