<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'
import { ref, onMounted, onBeforeMount, computed } from 'vue'

import { useBetStore, useGameStore, useSocketStore, useTiandipengPlayStore } from '@/stores'
import {
  ErrorCode,
  type TiandipengBetCountType,
  type XingpengBetReqMsg,
  type XingpengBetRspData,
} from '@/types'
import { padLeadingZero } from '@/utils/numbers'
import { TIANZHUPENG_PILLAR_COUNT } from '@/utils/constants'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { useIsComponentActive, useFallbackToast } from '@/composables'
import BetActions from '@/components/BetActions/'
import DanmaBetErrorModal from '../DanmaBetErrorModal.vue'
import ZhupengLikeSelectedNumberList from './ZhupengLikeSelectedNumberList.vue'
import TiandipengBetAmountInput from './TiandipengBetAmountInput.vue'
import TiandipengBetResultModal from './TiandipengBetResultModal.vue'

const betResultModalRef = ref<InstanceType<typeof TiandipengBetResultModal> | null>(null)
const betErrorModal = ref<InstanceType<typeof DanmaBetErrorModal> | null>(null)
const betReqMsg = ref<XingpengBetReqMsg>()
const showConfirmLoading = ref(false)

const toast = useToast()
const { t } = useI18n()
const { isComponentActive } = useIsComponentActive()
const { showErrorToast } = useFallbackToast()

const selfPlayStore = useTiandipengPlayStore()
const gameStore = useGameStore()
const socketStore = useSocketStore()
const betStore = useBetStore()

const title = computed(() => {
  if (selfPlayStore.isTianLianpeng) return t('tiandipengBetDashboard.tianlianpeng')
  if (selfPlayStore.isTianZhupeng) return t('tiandipengBetDashboard.tianzhupeng')
  return ''
})

const activeBetCountTypes = computed<TiandipengBetCountType[]>(() => {
  if (selfPlayStore.isTianZhupeng) {
    return ['TIANDIPENG3']
  }
  return ['TIANDIPENG2', 'TIANDIPENG3']
})

const selectedNumberCount = computed(() => {
  if (selfPlayStore.isTianZhupengLike) return gameStore.selectedPillarNumbers.length

  return gameStore.selectedNumbersSet.size
})

const handleClearBetsMaps = () => {
  gameStore.resetNumberPickers()
  gameStore.clearAllPillarsNumbers()
  gameStore.setCurrentPillarIndex(0)
  betStore.resetTiandipengBetsMap()
}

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
  socketStore.on('RSP.POST.bet', (data: XingpengBetRspData) => {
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
        gameStore.resetNumberPickers()
      } else {
        showErrorToast({
          code: data.msg.code || data.err,
        })
      }
      showConfirmLoading.value = false
    }
  })
}

onBeforeMount(() => {
  betStore.resetTiandipengBetsMap()
})

onMounted(() => {
  bindEvents()
})
</script>
<template>
  <div class="flex h-[680px] w-[250px] flex-col font-noto-sans-tc text-txt-base">
    <!-- Title bar -->
    <div class="flex items-center rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
      <div class="text-[14px] font-[700] leading-[23px] text-white">
        {{ title }}
      </div>
    </div>

    <div class="flex-1 overflow-y-auto border-b bg-white py-[3px] text-lg text-wave-blue">
      <div v-if="selfPlayStore.isTianLianpeng" class="flex flex-wrap px-[10px] py-[5px]">
        <div v-for="(number, index) in gameStore.sortedSelectedNumbers" :key="number">
          <span class="font-bold">{{ padLeadingZero(number, 2) }}</span>
          <span v-if="index < gameStore.selectedNumbersSet.size - 1">,</span>
        </div>
      </div>

      <div v-if="selfPlayStore.isTianLianpeng" class="flex flex-col px-[10px]">
        <ZhupengLikeSelectedNumberList :index="0" :title="$t('tiandipengBetDashboard.tema')" />
        <ZhupengLikeSelectedNumberList :index="1" :title="$t('tiandipengBetDashboard.zhengma')" />
      </div>

      <div v-if="selfPlayStore.isTianZhupeng" class="flex flex-col px-[10px]">
        <ZhupengLikeSelectedNumberList :index="0" :title="$t('tiandipengBetDashboard.tema')" />
        <ZhupengLikeSelectedNumberList
          v-for="n in TIANZHUPENG_PILLAR_COUNT"
          :key="n"
          :index="n"
          :title="String(n)"
        />
      </div>
    </div>

    <div class="bg-white py-[10px]">
      <div
        class="flex h-[34px] items-center gap-[10px] px-[10px] text-[13px]"
        v-for="play in activeBetCountTypes"
        :key="play"
      >
        <div class="flex w-[90px] gap-[5px]">
          <span class="text-txt-card-tit">{{ $t(`tiandipengBetCountType.${play}`) }}</span>
          <span class="flex-1 text-right font-bold text-wave-blue">
            {{ betStore.activeTiandipengBetCounts[play] }}
          </span>
          <span class="text-txt-card-base">{{ $t('tiandipengBetDashboard.peng') }}</span>
        </div>

        <span class="text-txt-card-tit">{{ $t('tiandipengBetDashboard.amountPerPeng') }}</span>

        <TiandipengBetAmountInput
          :play="play"
          :class="{ 'pointer-events-none': !gameStore.isPillarsContinuous }"
        />
      </div>
    </div>

    <div
      class="flex h-[27px] items-center justify-end bg-[#494949] px-[6px] text-[13px] text-white"
    >
      <span class="font-bold">{{ $t('tiandipengBetDashboard.ballCount') }}</span>
      <span class="mx-1 text-txt-base">|</span>
      <span class="mr-1 font-bold text-[#83B4FF]">{{ selectedNumberCount }}</span>
      <span class="font-bold">{{ $t('tiandipengBetDashboard.ball') }}</span>
    </div>

    <!-- Buttons -->
    <div
      class="flex items-center justify-center gap-[5px] rounded-b-[20px] bg-bw-100 px-[10px] py-[8px]"
    >
      <BetActions
        @clearAll="handleClearBetsMaps"
        @placeBet="handleTestConfirmBet"
        clearAllClass="w-[102px]"
        placeBetClass="w-[102px]"
      />
    </div>

    <TiandipengBetResultModal
      ref="betResultModalRef"
      :bet-req-msg="betReqMsg"
      :show-confirm-loading="showConfirmLoading"
      :on-confirm="handleConfirmBet"
      :on-cancel="handleCancelBet"
    />

    <DanmaBetErrorModal ref="betErrorModal" />
  </div>
</template>
