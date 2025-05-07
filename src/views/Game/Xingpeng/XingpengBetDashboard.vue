<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'
import { ref, onMounted, onBeforeMount, computed } from 'vue'

import { useBetStore, useGameStore, useSocketStore, useXingpengPlayStore } from '@/stores'
import {
  type XingpengBetRspData,
  ErrorCode,
  type XingpengBetCountType,
  type XingpengBetReqMsg,
} from '@/types'
import { padLeadingZero } from '@/utils/numbers'
import { ZHUPENG_PILLAR_COUNT } from '@/utils/constants'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { useIsComponentActive, useFallbackToast } from '@/composables'
import BetActions from '@/components/BetActions'
import XingpengBetResultModal from './XingpengBetResultModal.vue'
import ZhupengLikeSelectedNumberList from './ZhupengLikeSelectedNumberList.vue'
import XingpengBetAmountInput from './XingpengBetAmountInput.vue'

const betResultModalRef = ref<InstanceType<typeof XingpengBetResultModal> | null>(null)

const toast = useToast()
const { t } = useI18n()
const { isComponentActive } = useIsComponentActive()
const { showErrorToast } = useFallbackToast()

const gameStore = useGameStore()
const socketStore = useSocketStore()
const betStore = useBetStore()
const selfPlayStore = useXingpengPlayStore()
const betReqMsg = ref<XingpengBetReqMsg>()
const showConfirmLoading = ref(false)

const title = computed(() => {
  if (selfPlayStore.isLianpeng) return t('xingpengBetDashboard.lianpengExpress')
  if (selfPlayStore.isThreeZhongTwo) return t('xingpengBetDashboard.threeZhongTwo')
  if (selfPlayStore.isTwoZhongTe) return t('xingpengBetDashboard.twoZhongTe')
  if (selfPlayStore.isZhupeng) return t('xingpengBetDashboard.zhupeng')
  if (selfPlayStore.isShuangxingLianzhupeng) return t('xingpengBetDashboard.shuangxinglianzhupeng')
  if (selfPlayStore.isShuanglianpeng) return t('xingpengBetDashboard.shuanglianpeng')
  return ''
})

const activeBetCountTypes = computed<XingpengBetCountType[]>(() => {
  if (selfPlayStore.isShuangxingLianzhupeng) return ['XINGPENG3']
  if (selfPlayStore.isShuanglianpeng) return ['XINGPENG4']
  if (selfPlayStore.isThreeZhongTwo) return ['3ZHONG2']
  if (selfPlayStore.isTwoZhongTe) return ['2ZHONG_TE']
  return ['XINGPENG2', 'XINGPENG3', 'XINGPENG4', 'XINGPENG5']
})

const selectedNumberCount = computed(() => {
  if (selfPlayStore.isZhupengLike) return gameStore.selectedPillarNumbers.length
  return gameStore.selectedNumbersSet.size
})

const handleClearBetsMaps = () => {
  gameStore.resetNumberPickers()
  gameStore.clearAllPillarsNumbers()
  gameStore.setCurrentPillarIndex(0)
  betStore.resetXingpengBetsMap()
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
  betStore.resetXingpengBetsMap()
})

onMounted(() => {
  bindEvents()
})
</script>
<template>
  <div class="flex h-[680px] w-[260px] flex-col font-noto-sans-tc text-txt-base">
    <!-- Title bar -->
    <div class="flex items-center rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
      <div class="text-[14px] font-[700] leading-[23px] text-white">
        {{ title }}
      </div>
    </div>

    <div class="flex-1 overflow-y-auto border-b bg-white py-[3px] text-lg text-wave-blue">
      <div v-if="selfPlayStore.isLianpengLike" class="flex flex-wrap px-[10px] py-[5px]">
        <div v-for="(number, index) in gameStore.sortedSelectedNumbers" :key="number">
          <span class="font-bold">{{ padLeadingZero(number, 2) }}</span>
          <span v-if="index < gameStore.selectedNumbersSet.size - 1">,</span>
        </div>
      </div>

      <div v-if="selfPlayStore.isZhupeng" class="flex flex-col px-[10px]">
        <ZhupengLikeSelectedNumberList v-for="n in ZHUPENG_PILLAR_COUNT" :key="n" :index="n - 1" />
      </div>

      <div v-if="selfPlayStore.isShuangxingLianzhupeng" class="flex flex-col px-[10px]">
        <ZhupengLikeSelectedNumberList :index="0" :title="$t('xingpengBetDashboard.lian2xing')" />
        <ZhupengLikeSelectedNumberList :index="1" :title="$t('xingpengBetDashboard.zhu3xing')" />
      </div>

      <div v-if="selfPlayStore.isShuanglianpeng" class="flex flex-col px-[10px]">
        <ZhupengLikeSelectedNumberList :index="0" :title="$t('xingpengBetDashboard.lian2xing')" />
        <ZhupengLikeSelectedNumberList :index="1" :title="$t('xingpengBetDashboard.lian2xing')" />
      </div>
    </div>

    <div class="bg-white py-[10px]">
      <div
        class="flex h-[34px] items-center gap-[10px] px-[10px] text-[13px]"
        v-for="play in activeBetCountTypes"
        :key="play"
      >
        <div class="flex w-[100px] gap-[5px]">
          <span class="min-w-7 text-txt-card-tit">{{ $t(`xingpengBetCountType.${play}`) }}</span>
          <span class="flex-1 text-right font-bold text-wave-blue">
            {{ betStore.activeXingpengBetCounts[play] }}
          </span>
          <span class="text-txt-card-base">{{ $t('xingpengBetDashboard.peng') }}</span>
        </div>

        <span class="text-txt-card-tit">{{ $t('xingpengBetDashboard.amountPerPeng') }}</span>

        <XingpengBetAmountInput
          :play="play"
          :class="{ 'pointer-events-none': !gameStore.isPillarsContinuous }"
        />
      </div>
    </div>

    <div
      class="flex h-[27px] items-center justify-end bg-[#494949] px-[6px] text-[13px] text-white"
    >
      <span class="font-bold">{{ $t('xingpengBetDashboard.ballCount') }}</span>
      <span class="mx-1 text-txt-base">|</span>
      <span class="mr-1 font-bold text-[#83B4FF]">{{ selectedNumberCount }}</span>
      <span class="font-bold">{{ $t('xingpengBetDashboard.ball') }}</span>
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

    <XingpengBetResultModal
      ref="betResultModalRef"
      :bet-req-msg="betReqMsg"
      :show-confirm-loading="showConfirmLoading"
      :on-confirm="handleConfirmBet"
      :on-cancel="handleCancelBet"
    />
  </div>
</template>
