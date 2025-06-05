<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import BigNumber from 'bignumber.js'
import { useToast } from 'vue-toastification'
import { computed, h, onMounted, ref } from 'vue'

import {
  ErrorCode,
  type XingpengBetRspData,
  type XingpengBetCountType,
  type XingpengBetReqMsg,
} from '@/types'
import {
  useBetStore,
  useGameStore,
  usePlayStore,
  useSocketStore,
  useXingpengPlayStore,
} from '@/stores'
import { padLeadingZero } from '@/utils/numbers'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { useIsComponentActive, useFallbackToast } from '@/composables'
import { MobileBetNumpad } from '@/components/MobileBetNumpad'
import toastCloseIcon from '@/assets/images/toast-close-icon.svg'
import MobileBetBottomSheet from '../../MobileBetBottomSheet.vue'
import MobileBetBottomModal from '../../MobileBetBottomModal.vue'
import MobileXingpengBetResultModal from '../MobileXingpengBetResultModal.vue'
import MobileXingpengBetInput from '../MobileXingpengBetInput.vue'
import MobileLianpengNumberPickers from './MobileLianpengNumberPickers.vue'

const activeBetTypes: XingpengBetCountType[] = ['XINGPENG2', 'XINGPENG3', 'XINGPENG4', 'XINGPENG5']

const { t } = useI18n()
const { showErrorToast } = useFallbackToast()
const toast = useToast()
const { isComponentActive } = useIsComponentActive()

const socketStore = useSocketStore()
const gameStore = useGameStore()
const playStore = usePlayStore()
const betStore = useBetStore()
const selfPlayStore = useXingpengPlayStore()

const numpadRef = ref<InstanceType<typeof MobileBetNumpad>>()

const betResultModalRef = ref<InstanceType<typeof MobileXingpengBetResultModal>>()

const betBottomSheetOpen = ref(true)

const betBottomModalOpen = ref(false)

const activeOdds = ref<XingpengBetCountType>('XINGPENG2')

const focusedBetType = ref<XingpengBetCountType>()

const betReqMsg = ref<XingpengBetReqMsg>()

const showConfirmLoading = ref(false)

const focusedValue = computed(() => {
  if (focusedBetType.value === undefined) return ''
  return betStore.xingpengBetsMap.get(focusedBetType.value)?.toString() || ''
})

const amount = computed(() => {
  const total = activeBetTypes.reduce((total, betType) => {
    const pengCount = betStore.activeXingpengBetCounts[betType] ?? 0
    const amount = betStore.xingpengBetsMap.get(betType) ?? 0
    const calc = new BigNumber(amount).times(pengCount)
    return total.plus(calc)
  }, new BigNumber(0))
  return total.toString()
})

const focusBetType = (betType?: XingpengBetCountType) => {
  focusedBetType.value = betType
}

const handleBetNumpadUpdate = (value: string) => {
  if (focusedBetType.value !== undefined) {
    betStore.updateXingpengBetsMap({
      play: focusedBetType.value,
      amount: Number(value),
    })
  } else {
    activeBetTypes.forEach((betType) => {
      const isDisabled = !betStore.activeXingpengBetCounts[betType]
      if (isDisabled) return

      betStore.updateXingpengBetsMap({
        play: betType,
        amount: Number(value),
      })
    })
  }
}

const openBetBottomModal = () => {
  betBottomModalOpen.value = true
  // 無碰數時不能 focus
  if (!betStore.activeXingpengBetCounts[activeBetTypes[0]]) return
  focusBetType(activeBetTypes[0])
}

const clearBetBottomModal = () => {
  betStore.xingpengBetsMap.clear()
  numpadRef.value?.clear()
  focusBetType()
}

const confirmBetBottomModal = () => {
  // TODO remove any
  betReqMsg.value = betStore.postBetsToWs({ isTest: true }) as any
  if (!betReqMsg.value?.data.orders.length) return
  betBottomModalOpen.value = false
  betResultModalRef.value?.showModal()
}

const toggleBetBottomModal = (v: boolean) => {
  betBottomModalOpen.value = v
  !v && clearBetBottomModal()
}

const toastSuccess = () => {
  toast.success(t('shuangmianDashboard.betSuccess'), {
    closeButton: h('img', { src: toastCloseIcon }),
  })
}

const confirmBetResultModal = () => {
  showConfirmLoading.value = true
  betStore.postBetsToWs()
}

const cancelBetResultModal = () => {
  betBottomModalOpen.value = true
  betBottomSheetOpen.value = true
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
          options: {
            closeButton: h('img', { src: toastCloseIcon }),
          },
        })
      }
    } else {
      // 正式單
      if (data.err === ErrorCode.success) {
        toastSuccess()
        cancelBetResultModal()
        toggleBetBottomModal(false)
        selfPlayStore.resetNumberPickers()
      } else {
        showErrorToast({
          code: data.msg.code || data.err,
          options: {
            closeButton: h('img', { src: toastCloseIcon }),
          },
        })
      }
      showConfirmLoading.value = false
    }
  })
}

onMounted(() => {
  bindEvents()
  selfPlayStore.resetNumberPickers()
})
</script>

<template>
  <div class="pb-24">
    <MobileLianpengNumberPickers :active-odds="activeOdds" />
  </div>

  <MobileBetBottomSheet
    :open="betBottomSheetOpen && !!selfPlayStore.selectedNumbersSet.size"
    :number-count="selfPlayStore.selectedNumbersSet.size"
    @confirm="openBetBottomModal()"
    @clear="selfPlayStore.resetNumberPickers()"
  >
    <template #prepend-show>
      <div class="flex items-center justify-between bg-[#494949] p-1.5">
        <button
          class="btn h-6 min-h-fit rounded-[100px] border-none px-[10px] py-[4px] text-[13px] font-[700] text-white"
          :class="{ 'btn-primary': activeOdds === betType }"
          @click="activeOdds = betType"
          v-for="betType in activeBetTypes"
          :key="betType"
        >
          {{ $t(`xingpengBetCountType.${betType}`) + $t('numberPicker.odds') }}
        </button>
      </div>
    </template>
  </MobileBetBottomSheet>

  <MobileBetBottomModal
    :amount="amount"
    :open="betBottomModalOpen"
    :count="activeBetTypes.length"
    @clear="clearBetBottomModal()"
    @confirm="confirmBetBottomModal()"
    @update:open="toggleBetBottomModal($event)"
  >
    <template #subtitle>
      {{ $t(`play.${playStore.currentMainPlayId}`) }}
      -
      {{ $t(`xingpengSubPlay.${selfPlayStore.currentXingpengNavId}`) }}
    </template>

    <template #bet-number-list>
      <div class="flex flex-wrap items-center justify-center bg-[#383838] p-1">
        <div
          v-for="(number, index) in selfPlayStore.sortedSelectedNumbers"
          :key="number"
          class="font-arial text-[16px] font-bold text-[#FFEC87]"
        >
          <span>{{ padLeadingZero(number, 2) }}</span>
          <span v-if="index < selfPlayStore.sortedSelectedNumbers.length - 1" class="mr-1">, </span>
        </div>
      </div>
    </template>

    <template #bet-input-list>
      <div class="grid gap-2.5 p-2.5">
        <MobileXingpengBetInput
          :bet-type="betType"
          :focused="focusedBetType === betType"
          :class="{ 'border-b border-[#ECECEC]': idx < activeBetTypes.length - 1 }"
          @input-focus="focusBetType(betType)"
          @input-click="focusBetType(betType)"
          v-for="(betType, idx) in activeBetTypes"
          :key="betType"
        />
      </div>
    </template>

    <template #bet-numpad>
      <MobileBetNumpad
        ref="numpadRef"
        :external-value="focusedValue"
        :focused="focusedBetType === undefined"
        @update="handleBetNumpadUpdate"
        @input-focus="focusBetType()"
        @input-click="focusBetType()"
      />
    </template>
  </MobileBetBottomModal>

  <MobileXingpengBetResultModal
    ref="betResultModalRef"
    :bet-req-msg="betReqMsg"
    :show-confirm-loading="showConfirmLoading"
    @confirm="confirmBetResultModal"
    @cancel="cancelBetResultModal"
  >
    <template #title>
      {{ gameStore.currentGameSetting?.name }}
      <span class="mx-1 font-bold text-wave-blue">
        {{ gameStore.currentGameSetting?.span?.code }}
      </span>
      {{ $t('gameNav.span') }}
    </template>

    <template #subtitle>
      {{ $t(`play.${playStore.currentMainPlayId}`) }}
      -
      {{ $t(`xingpengSubPlay.${selfPlayStore.currentXingpengNavId}`) }}
    </template>
  </MobileXingpengBetResultModal>
</template>
