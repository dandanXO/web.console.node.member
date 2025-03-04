<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ref, onMounted, computed } from 'vue'
import { useToast } from 'vue-toastification'

import { useIsComponentActive } from '@/composables'
import { useGameStore, useSocketStore } from '@/stores'
import { type SocketResponseData, type Order, ErrorCode } from '@/types'
import { getLianpengCount } from '@/utils/peng'
import { padLeadingZero } from '@/utils/numbers'
import { isErrorCodeWithinSeries } from '@/utils/error'
import BetActions from '@/components/BetActions'
import BetConfirmModal from '../BetConfirmModal.vue'
import BetErrorModal from '../BetErrorModal.vue'
import BuzhongBetAmountInput from './BuzhongBetAmountInput.vue'

const toast = useToast()
const { t } = useI18n()
const { isComponentActive } = useIsComponentActive()
const gameStore = useGameStore()
const socketStore = useSocketStore()

const betConfirmModal = ref<InstanceType<typeof BetConfirmModal> | null>(null)
const betErrorModal = ref<InstanceType<typeof BetErrorModal> | null>(null)

const pengCount = computed(() => {
  const total = gameStore.selectedNumbersSet.size
  const selection = parseInt(gameStore.currentBuzhongId.slice(0, 1))
  return getLianpengCount(total, selection)
})

const handleClearNumberPickers = () => {
  gameStore.resetNumberPickers()
  gameStore.buzhongBetAmount = 0
}

const handleTestConfirmBet = () => {
  // TODO: 使用 Buzhong 自己的 post bet function
  gameStore.postCurrentBetsToWs({ isTest: true })
}

const handleConfirmBet = () => {
  // TODO: 使用 Buzhong 自己的 post bet function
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
        {{ $t(`buzhongSubPlay.${gameStore.currentBuzhongId}`) }} -
        <span class="text-main-700">{{ $t('buzhongBetDashboard.multiSelectionBet') }}</span>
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

    <div
      class="flex h-[27px] items-center justify-end bg-[#494949] px-[6px] text-[13px] text-white"
    >
      <div>
        <span class="font-bold">{{ $t('buzhongBetDashboard.ballCount') }}</span>
        <span class="mx-1 text-txt-base">|</span>
        <span class="mr-1 font-bold text-[#83B4FF]">{{ gameStore.selectedNumbersSet.size }}</span>
        <span class="font-bold">{{ $t('buzhongBetDashboard.ball') }}</span>
      </div>

      <div class="flex-1"></div>

      <div>
        <span class="font-bold">{{ $t('buzhongBetDashboard.ballCount') }}</span>
        <span class="mx-1 text-txt-base">|</span>
        <span class="mr-1 font-bold text-main-400">{{ pengCount }}</span>
        <span class="font-bold">{{ $t('buzhongBetDashboard.ball') }}</span>
      </div>
    </div>

    <!-- Buttons -->
    <div
      class="flex flex-col items-center justify-center gap-[15px] rounded-b-[20px] bg-bw-100 px-[10px] py-[8px]"
    >
      <BuzhongBetAmountInput />

      <BetActions
        @clearAll="handleClearNumberPickers"
        @placeBet="handleTestConfirmBet"
        clearAllClass="w-[102px]"
        placeBetClass="w-[102px]"
      />
    </div>

    <BetConfirmModal
      ref="betConfirmModal"
      :on-confirm="handleConfirmBet"
      :on-cancel="() => betConfirmModal?.close()"
    />

    <BetErrorModal ref="betErrorModal" />
  </div>
</template>
