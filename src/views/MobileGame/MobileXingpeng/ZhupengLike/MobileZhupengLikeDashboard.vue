<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import BigNumber from 'bignumber.js'
import { useToast } from 'vue-toastification'
import { computed, h, onMounted, ref, watch } from 'vue'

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
import { MIN_ZHU_PILLAR_COUNT, MOBILE_MIN_ZHU_PILLAR_COUNT } from '@/utils/constants'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { useIsComponentActive, useFallbackToast } from '@/composables'
import { MobileBetNumpad } from '@/components/MobileBetNumpad'
import toastCloseIcon from '@/assets/images/toast-close-icon.svg'
import MobileBetBottomSheet from '../../MobileBetBottomSheet.vue'
import MobileBetBottomModal from '../../MobileBetBottomModal.vue'
import MobileXingpengBetResultModal from '../MobileXingpengBetResultModal.vue'
import MobileXingpengBetInput from '../MobileXingpengBetInput.vue'
import MobileXingpengPillarNumberList from '../MobileXingpengPillarNumberList.vue'
import MobileZhupengLikeNumberPickers from './MobileZhupengLikeNumberPickers.vue'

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

const betBottomModalOpen = ref(false)

const activeOdds = ref<XingpengBetCountType>('XINGPENG2')

const focusedBetType = ref<XingpengBetCountType>()

const betReqMsg = ref<XingpengBetReqMsg>()

const showConfirmLoading = ref(false)

const activeBetTypes = computed<XingpengBetCountType[]>(() => {
  if (selfPlayStore.isZhupeng) return ['XINGPENG2', 'XINGPENG3', 'XINGPENG4', 'XINGPENG5']
  else if (selfPlayStore.isShuangxingLianzhupeng) return ['XINGPENG3']
  else if (selfPlayStore.isShuanglianpeng) return ['XINGPENG4']
  return []
})

const focusedValue = computed(() => {
  if (focusedBetType.value === undefined) return ''
  return betStore.xingpengBetsMap.get(focusedBetType.value)?.toString() || ''
})

const amount = computed(() => {
  const total = activeBetTypes.value.reduce((total, betType) => {
    const pengCount = betStore.activeXingpengBetCounts[betType] ?? 0
    const amount = betStore.xingpengBetsMap.get(betType) ?? 0
    const calc = new BigNumber(amount).times(pengCount)
    return total.plus(calc)
  }, new BigNumber(0))
  return total.toString()
})

const pickerWrapperClass = computed(() => {
  if (selfPlayStore.isZhupeng)
    return {
      'pb-24': selfPlayStore.hasCurrentPillar,
      'pb-16': !selfPlayStore.hasCurrentPillar,
    }

  return {
    'pb-16': selfPlayStore.hasCurrentPillar,
    'h-[calc(100%-64px)]':
      !selfPlayStore.hasCurrentPillar && !selfPlayStore.selectedPillarNumbers.length,
    'h-full pb-16': !selfPlayStore.hasCurrentPillar && selfPlayStore.selectedPillarNumbers.length,
  }
})

const pillarBetModalOpen = computed(() => {
  if (selfPlayStore.isZhupeng) return !selfPlayStore.hasCurrentPillar
  return !!selfPlayStore.selectedPillarNumbers.length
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
    activeBetTypes.value.forEach((betType) => {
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
  if (!selfPlayStore.isPillarsContinuous) {
    const index = selfPlayStore.getFirstEmptyPillarIndex(MIN_ZHU_PILLAR_COUNT)
    if (index < 0) return
    toast.error(t('shuangmianDashboard.reselectPillar', { pillar: t(`number.${index + 1}`) }), {
      closeButton: h('img', { src: toastCloseIcon }),
    })
    return
  }

  betBottomModalOpen.value = true
  // 無碰數時不能 focus
  if (!betStore.activeXingpengBetCounts[activeBetTypes.value[0]]) return
  focusBetType(activeBetTypes.value[0])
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
        selfPlayStore.resetNumberPickers({ isMobile: true })
        selfPlayStore.pillarCount = MOBILE_MIN_ZHU_PILLAR_COUNT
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

watch(
  () => selfPlayStore.currentXingpengNavId,
  () => {
    selfPlayStore.resetNumberPickers({ isMobile: true })
  },
)

onMounted(() => {
  bindEvents()
  selfPlayStore.resetNumberPickers({ isMobile: true })
})
</script>

<template>
  <div :class="pickerWrapperClass">
    <MobileZhupengLikeNumberPickers />
  </div>

  <MobileBetBottomSheet
    :open="pillarBetModalOpen"
    :number-count="selfPlayStore.selectedPillarNumbers.length"
    :disable-clear="selfPlayStore.selectedPillarNumbers.length === 0"
    :show-confirm="selfPlayStore.selectedPillarNumbers.length > 0"
    @clear="selfPlayStore.clearAllPillarsNumbers()"
    @confirm="openBetBottomModal()"
  />

  <MobileBetBottomSheet
    :open="selfPlayStore.hasCurrentPillar"
    :number-count="selfPlayStore.getPillarNumbers().length"
    :confirm-text="$t('mobileSheet.confirmToAddPillar')"
    @clear="selfPlayStore.clearPillarNumbers()"
    @confirm="selfPlayStore.resetCurrentPillarIndex()"
  >
    <template #prepend-show>
      <div
        v-if="selfPlayStore.isZhupeng"
        v-show="selfPlayStore.hasCurrentPillar"
        class="flex items-center justify-between bg-[#494949] p-1.5"
      >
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
      <div v-if="selfPlayStore.isZhupeng" class="bg-[#383838] p-2">
        <MobileXingpengPillarNumberList
          v-for="n in selfPlayStore.pillarCount"
          :key="n"
          :index="n - 1"
          :numbers="selfPlayStore.getPillarNumbers(n - 1)"
        />
      </div>
      <div v-else-if="selfPlayStore.isShuangxingLianzhupeng" class="bg-[#383838] p-2">
        <MobileXingpengPillarNumberList
          :index="0"
          :title="$t('xingpengPillarPicker.lian2xing')"
          :numbers="selfPlayStore.getPillarNumbers(0)"
        />
        <MobileXingpengPillarNumberList
          :index="1"
          :title="$t('xingpengPillarPicker.zhu3xing')"
          :numbers="selfPlayStore.getPillarNumbers(1)"
        />
      </div>
      <div v-else-if="selfPlayStore.isShuanglianpeng" class="bg-[#383838] p-2">
        <MobileXingpengPillarNumberList
          :index="0"
          :title="$t('xingpengPillarPicker.lian2xing')"
          :numbers="selfPlayStore.getPillarNumbers(0)"
        />
        <MobileXingpengPillarNumberList
          :index="1"
          :title="$t('xingpengPillarPicker.lian2xing')"
          :numbers="selfPlayStore.getPillarNumbers(1)"
        />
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
