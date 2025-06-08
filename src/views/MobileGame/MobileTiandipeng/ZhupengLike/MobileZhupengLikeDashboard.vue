<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import BigNumber from 'bignumber.js'
import { useToast } from 'vue-toastification'
import { computed, h, onMounted, ref, watch } from 'vue'

import {
  ErrorCode,
  type TiandipengBetCountType,
  type XingpengBetReqMsg,
  type XingpengBetRspData,
} from '@/types'
import {
  useBetStore,
  useGameStore,
  usePlayStore,
  useSocketStore,
  useTiandipengPlayStore,
} from '@/stores'
import { MIN_TIAN_ZHU_PILLAR_COUNT, MOBILE_MIN_ZHU_PILLAR_COUNT } from '@/utils/constants'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { useIsComponentActive, useFallbackToast } from '@/composables'
import { MobileBetNumpad } from '@/components/MobileBetNumpad'
import toastCloseIcon from '@/assets/images/toast-close-icon.svg'
import MobileBetBottomSheet from '../../MobileBetBottomSheet.vue'
import MobileBetBottomModal from '../../MobileBetBottomModal.vue'
import MobileTiandipengBetInput from '../MobileTiandipengBetInput.vue'
import MobileTiandipengPillarNumberList from '../MobileTiandipengPillarNumberList.vue'
import MobileZhupengLikeNumberPickers from './MobileZhupengLikeNumberPickers.vue'
import MobileTiandipengBetResultModal from '../MobileTiandipengBetResultModal.vue'

const { t } = useI18n()
const { showErrorToast } = useFallbackToast()
const toast = useToast()
const { isComponentActive } = useIsComponentActive()

const socketStore = useSocketStore()
const selfPlayStore = useTiandipengPlayStore()
const playStore = usePlayStore()
const gameStore = useGameStore()
const betStore = useBetStore()

const numpadRef = ref<InstanceType<typeof MobileBetNumpad>>()

const betResultModalRef = ref<InstanceType<typeof MobileTiandipengBetResultModal>>()

const betBottomModalOpen = ref(false)

const activeOdds = ref<TiandipengBetCountType>('TIANDIPENG2')

const focusedBetType = ref<TiandipengBetCountType>()

const betReqMsg = ref<XingpengBetReqMsg>()

const showConfirmLoading = ref(false)

const activeBetTypes = computed<TiandipengBetCountType[]>(() => {
  // TODO: 加上特串
  if (selfPlayStore.isTianZhupeng) return ['TIANDIPENG3']
  return ['TIANDIPENG2', 'TIANDIPENG3']
})

const focusedValue = computed(() => {
  if (focusedBetType.value === undefined) return ''
  return betStore.tiandipengBetsMap.get(focusedBetType.value)?.toString() || ''
})

const amount = computed(() => {
  const total = activeBetTypes.value.reduce((total, betType) => {
    const pengCount = betStore.activeTiandipengBetCounts[betType] ?? 0
    const amount = betStore.tiandipengBetsMap.get(betType) ?? 0
    const calc = new BigNumber(amount).times(pengCount)
    return total.plus(calc)
  }, new BigNumber(0))
  return total.toString()
})

const pickerWrapperClass = computed(() => {
  if (selfPlayStore.isTianZhupeng)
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
  if (selfPlayStore.isTianZhupengLike) return !selfPlayStore.hasCurrentPillar
  return !!selfPlayStore.selectedPillarNumbers.length
})

const focusBetType = (betType?: TiandipengBetCountType) => {
  focusedBetType.value = betType
}

const handleBetNumpadUpdate = (value: string) => {
  if (focusedBetType.value !== undefined) {
    betStore.updateTiandipengBetsMap({
      play: focusedBetType.value,
      amount: Number(value),
    })
  } else {
    activeBetTypes.value.forEach((betType) => {
      const isDisabled = !betStore.activeTiandipengBetCounts[betType]
      if (isDisabled) return

      betStore.updateTiandipengBetsMap({
        play: betType,
        amount: Number(value),
      })
    })
  }
}

const openBetBottomModal = () => {
  if (!selfPlayStore.isPillarsContinuous) {
    const index = selfPlayStore.getFirstEmptyPillarIndex(MIN_TIAN_ZHU_PILLAR_COUNT)
    if (index < 0) return
    toast.error(t('shuangmianDashboard.reselectPillar', { pillar: t(`number.${index + 1}`) }), {
      closeButton: h('img', { src: toastCloseIcon }),
    })
    return
  }

  betBottomModalOpen.value = true
  // 無碰數時不能 focus
  if (!betStore.activeTiandipengBetCounts[activeBetTypes.value[0]]) return
  focusBetType(activeBetTypes.value[0])
}

const clearBetBottomModal = () => {
  betStore.tiandipengBetsMap.clear()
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

const confirmBetConfirmModal = () => {
  showConfirmLoading.value = true
  betStore.postBetsToWs()
}

const cancelBetConfirmModal = () => {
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
        cancelBetConfirmModal()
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
  () => selfPlayStore.currentTiandipengNavId,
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
    <MobileZhupengLikeNumberPickers :active-odds="activeOdds" />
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
        v-if="selfPlayStore.isTianZhupengLike"
        v-show="selfPlayStore.hasCurrentPillar"
        class="flex items-center justify-center gap-[30px] bg-[#494949] p-1.5"
      >
        <button
          class="btn h-[23px] min-h-fit w-[46px] rounded-[100px] border-none px-[10px] py-[4px] text-[13px] font-[700] text-white"
          :class="{ 'btn-primary': activeOdds === betType }"
          @click="activeOdds = betType"
          v-for="betType in activeBetTypes"
          :key="betType"
        >
          {{ $t(`tiandipengBetCountTypeBrief.${betType}`) }}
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
      {{ $t(`play.${playStore.currentMainPlayId}`) }} -
      {{ $t(`tiandipengSubPlay.${selfPlayStore.currentTiandipengNavId}`) }}
    </template>

    <template #bet-number-list>
      <div v-if="selfPlayStore.isTianLianpeng" class="bg-[#383838] p-2">
        <MobileTiandipengPillarNumberList
          :index="0"
          :title="$t('tiandipengPillarPicker.tema')"
          :numbers="selfPlayStore.getPillarNumbers(0)"
        />
        <MobileTiandipengPillarNumberList
          :index="1"
          :title="$t('tiandipengPillarPicker.zhengma')"
          :numbers="selfPlayStore.getPillarNumbers(1)"
        />
      </div>
      <div v-else-if="selfPlayStore.isTianZhupeng" class="bg-[#383838] p-2">
        <MobileTiandipengPillarNumberList
          :index="0"
          :title="$t('tiandipengPillarPicker.tema')"
          :numbers="selfPlayStore.getPillarNumbers(0)"
        />

        <MobileTiandipengPillarNumberList
          v-for="n in selfPlayStore.pillarCount"
          :key="n"
          :index="n"
          :title="`${$t('tiandipengPillarPicker.zhu')}${n}`"
          :numbers="selfPlayStore.getPillarNumbers(n)"
        />
      </div>
    </template>

    <template #bet-input-list>
      <div class="grid gap-2.5 p-2.5">
        <MobileTiandipengBetInput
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

  <MobileTiandipengBetResultModal
    ref="betResultModalRef"
    :bet-req-msg="betReqMsg"
    :show-confirm-loading="showConfirmLoading"
    @confirm="confirmBetConfirmModal"
    @cancel="cancelBetConfirmModal"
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
      {{ $t(`tiandipengSubPlay.${selfPlayStore.currentTiandipengNavId}`) }}
    </template>
  </MobileTiandipengBetResultModal>
</template>
