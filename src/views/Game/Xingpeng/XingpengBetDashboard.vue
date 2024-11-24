<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'
import { ref, onMounted, onBeforeMount, computed } from 'vue'

import { useGameStore, useSocketStore } from '@/stores'
import { type SocketResponseData, type Order, ErrorCode } from '@/types'
import { padLeadingZero } from '@/utils/numbers'
import { xingpengPlays } from '@/utils/constants'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { useIsComponentActive } from '@/composables'
import BetActions from '@/components/BetActions/'
import BetConfirmModal from '../BetConfirmModal.vue'
import BetErrorModal from '../BetErrorModal.vue'
import XingpengBetAmountInput from './XingpengBetAmountInput.vue'

const betConfirmModal = ref<InstanceType<typeof BetConfirmModal> | null>(null)
const betErrorModal = ref<InstanceType<typeof BetErrorModal> | null>(null)

const toast = useToast()
const { t } = useI18n()
const { isComponentActive } = useIsComponentActive()
const gameStore = useGameStore()
const socketStore = useSocketStore()

const title = computed(() => {
  if (gameStore.isLianpeng) return t('xingpengBetDashboard.lianpengExpress')
  if (gameStore.isZhupeng) return t('xingpengBetDashboard.zhupeng')
  if (gameStore.isShuangxingLianzhupeng) return t('xingpengBetDashboard.shuangxinglianzhupeng')
  return ''
})

const activeXingpengPlays = computed(() => {
  if (gameStore.isShuangxingLianzhupeng) return xingpengPlays.filter((p) => p.id === '3XING')

  return xingpengPlays
})

const selectedNumberCount = computed(() => {
  if (gameStore.isZhupeng)
    return Object.values(gameStore.numberPillarMap).filter((p) => p !== undefined).length

  return gameStore.selectedNumbersSet.size
})

const handleClearBetAmounts = () => {
  gameStore.resetNumberPickers()
  gameStore.clearAllPillarsNumbers()
  gameStore.setCurrentPillarIndex(0)
  gameStore.resetXingpengBetAmounts()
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

onBeforeMount(() => {
  gameStore.resetXingpengBetAmounts()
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
      <div v-if="gameStore.isLianpeng" class="flex flex-wrap px-[10px] py-[5px]">
        <div v-for="(number, index) in gameStore.sortedSelectedNumbers" :key="number">
          <span class="font-bold">{{ padLeadingZero(number, 2) }}</span>
          <span v-if="index < gameStore.selectedNumbersSet.size - 1">,</span>
        </div>
      </div>

      <div v-if="gameStore.isZhupeng" class="flex flex-col px-[10px]">
        <template v-for="n in 10" :key="n">
          <div
            v-if="gameStore.getPillarNumbers(n - 1).length"
            class="flex items-center gap-[10px] border-b border-bw-100 py-[5px]"
          >
            <div
              class="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#727272] font-arial text-[11px] font-bold text-white"
            >
              {{ n }}
            </div>

            <div class="flex flex-1 flex-wrap">
              <div v-for="(number, index) in gameStore.getPillarNumbers(n - 1)" :key="number">
                <span class="font-bold">{{ padLeadingZero(number, 2) }}</span>
                <span v-if="index < gameStore.getPillarNumbers(n - 1).length - 1">,</span>
              </div>
            </div>
          </div>
        </template>
      </div>

      <div v-if="gameStore.isShuangxingLianzhupeng" class="flex flex-col px-[10px]">
        <div
          v-if="gameStore.getPillarNumbers(0).length"
          class="flex items-center gap-[10px] border-b border-bw-100 py-[5px]"
        >
          <div
            class="flex h-[18px] items-center justify-center rounded-full bg-[#727272] px-[9px] font-arial text-[11px] font-bold text-white"
          >
            {{ $t('xingpengBetDashboard.lian2xing') }}
          </div>

          <div class="flex flex-1 flex-wrap">
            <div v-for="(number, index) in gameStore.getPillarNumbers(0)" :key="number">
              <span class="font-bold">{{ padLeadingZero(number, 2) }}</span>
              <span v-if="index < gameStore.getPillarNumbers(0).length - 1">,</span>
            </div>
          </div>
        </div>
        <div
          v-if="gameStore.getPillarNumbers(1).length"
          class="flex items-center gap-[10px] border-b border-bw-100 py-[5px]"
        >
          <div
            class="flex h-[18px] items-center justify-center rounded-full bg-[#727272] px-[9px] font-arial text-[11px] font-bold text-white"
          >
            {{ $t('xingpengBetDashboard.zhu3xing') }}
          </div>

          <div class="flex flex-1 flex-wrap">
            <div v-for="(number, index) in gameStore.getPillarNumbers(1)" :key="number">
              <span class="font-bold">{{ padLeadingZero(number, 2) }}</span>
              <span v-if="index < gameStore.getPillarNumbers(1).length - 1">,</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="bg-white py-[10px]">
      <div
        class="flex h-[34px] items-center gap-[10px] px-[10px] text-[13px]"
        v-for="play in activeXingpengPlays"
        :key="play.id"
      >
        <div class="flex w-[90px] gap-[5px]">
          <span class="text-txt-card-tit">{{ play.title }}</span>
          <span class="flex-1 text-right font-bold text-wave-blue">
            <!-- TODO: 現在的碰數 -->10
          </span>
          <span class="text-txt-card-base">{{ $t('xingpengBetDashboard.peng') }}</span>
        </div>

        <span class="text-txt-card-tit">{{ $t('xingpengBetDashboard.amountPerPeng') }}</span>

        <XingpengBetAmountInput
          :play="play.id"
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
        @clearAll="handleClearBetAmounts"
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
