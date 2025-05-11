<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'
import { ref, computed, onMounted } from 'vue'

import { useIsComponentActive, useFallbackToast } from '@/composables'
import { useSocketStore, useDuoxuanPlayStore, useBetStore } from '@/stores'
import { type DuoxuanBetReqMsg, type DuoxuanBetRspData, ErrorCode } from '@/types'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { DUOXUAN_DUOZU_CORRECT_NUMS } from '@/utils/constants'
import BetActions from '@/components/BetActions'
import DuoxuanDuozuBetResultModal from './DuoxuanDuozuBetResultModal.vue'
import DuoxuanDuozuBetAmountInput from './DuoxuanDuozuBetAmountInput.vue'

const betResultModalRef = ref<InstanceType<typeof DuoxuanDuozuBetResultModal> | null>(null)

const toast = useToast()
const { t } = useI18n()
const { isComponentActive } = useIsComponentActive()
const { showErrorToast } = useFallbackToast()

const socketStore = useSocketStore()
const betStore = useBetStore()
const selfPlayStore = useDuoxuanPlayStore()
const betReqMsg = ref<DuoxuanBetReqMsg>()
const showConfirmLoading = ref(false)

const displayingDuozuSets = computed(() => {
  const duozuSetsNum = DUOXUAN_DUOZU_CORRECT_NUMS[selfPlayStore.currentDuoxuanId]

  return selfPlayStore.duozuSelectedSets
    .filter((sets) => sets.length === duozuSetsNum)
    .map((sets) => sets.sort((a, b) => Number(a) - Number(b)))
})

const handleTestConfirmBet = () => {
  // TODO remove any
  betReqMsg.value = betStore.postBetsToWs({ isTest: true }) as any
  betReqMsg.value?.data.orders.length && betResultModalRef.value?.showModal()
}

const handleConfirmBet = () => {
  showConfirmLoading.value = true
  betStore.postBetsToWs()
}

const handleCancelBet = () => {
  betResultModalRef.value?.close()
  showConfirmLoading.value = false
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
        showErrorToast({
          code: data.msg.code || data.err,
        })
      }
    } else {
      if (data.err === ErrorCode.success) {
        toast.success(t('shuangmianDashboard.betSuccess'))
        betResultModalRef.value?.close()
        selfPlayStore.resetNumberPickers()
      } else {
        showErrorToast({
          code: data.msg.code || data.err,
        })
      }
      showConfirmLoading.value = false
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
        {{ $t(`duoxuanPlay.${selfPlayStore.currentDuoxuanId}`) }} -
        <span class="text-main-700">{{ $t('duoxuanBetDashboard.duozuBet') }}</span>
      </div>
    </div>

    <!-- Inputs -->
    <div class="flex-1 overflow-y-auto border-b bg-white text-lg text-wave-blue">
      <div class="flex flex-col flex-wrap">
        <div
          v-for="(sets, index) in displayingDuozuSets"
          :key="index"
          class="flex h-[57px] items-center justify-between border-b border-[#ececec] px-2.5"
        >
          <div class="flex flex-col justify-center gap-[5px] py-[5px] text-[15px]">
            <div class="flex h-[18px] items-center font-noto-sans-tc font-bold text-wave-blue">
              {{ sets.join(',') }}
            </div>
            <div class="flex h-[18px] items-center">
              <span class="mr-[5px] text-txt-base">@</span>
              <span class="text-wave-red">9.5</span>
            </div>
          </div>
          <img
            @click="selfPlayStore.removeDuozuNumberSetByIndex(index)"
            class="h-[18px] w-[18px] cursor-pointer"
            src="@/assets/images/delete-bet-icon.svg"
            alt="Delete"
          />
        </div>
      </div>
    </div>

    <div
      class="flex h-[27px] items-center justify-end bg-[#494949] px-[6px] text-[13px] text-white"
    >
      <div>
        <span class="font-bold">{{ $t('duoxuanBetDashboard.slipsCount') }}</span>
        <span class="mx-1 text-txt-base">|</span>
        <span class="mr-1 font-bold text-main-400">{{ displayingDuozuSets.length }}</span>
        <span class="font-bold">{{ $t('duoxuanBetDashboard.bet') }}</span>
      </div>
    </div>

    <!-- Buttons -->
    <div
      class="flex flex-col items-center justify-center gap-[15px] rounded-b-[20px] bg-bw-100 px-[10px] py-[8px]"
    >
      <DuoxuanDuozuBetAmountInput />

      <BetActions
        @clearAll="selfPlayStore.clearDuozuSelectedNumbers()"
        @placeBet="handleTestConfirmBet"
        clearAllClass="w-[102px]"
        placeBetClass="w-[102px]"
      />
    </div>

    <DuoxuanDuozuBetResultModal
      ref="betResultModalRef"
      :bet-req-msg="betReqMsg"
      :show-confirm-loading="showConfirmLoading"
      :on-confirm="handleConfirmBet"
      :on-cancel="handleCancelBet"
    />
  </div>
</template>
