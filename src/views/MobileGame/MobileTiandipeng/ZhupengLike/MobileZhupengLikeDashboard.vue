<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import BigNumber from 'bignumber.js'
import { useToast } from 'vue-toastification'
import { computed, h, onMounted, onBeforeUnmount, ref, watch } from 'vue'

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
import { TIANZHUPENG_PILLAR_COUNT } from '@/utils/constants'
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
  if (selfPlayStore.isTianZhupeng) {
    return ['TIANDIPENG3']
  }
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
      'pb-24': gameStore.hasCurrentPillar,
      'pb-16': !gameStore.hasCurrentPillar,
    }

  return {
    'pb-16': gameStore.hasCurrentPillar,
    'h-[calc(100%-64px)]': !gameStore.hasCurrentPillar && !gameStore.selectedPillarNumbers.length,
    'h-full pb-16': !gameStore.hasCurrentPillar && gameStore.selectedPillarNumbers.length,
  }
})

const pillarBetModalOpen = computed(() => {
  if (selfPlayStore.isTianZhupengLike) return !gameStore.hasCurrentPillar
  return !!gameStore.selectedPillarNumbers.length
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
    activeBetTypes.value.forEach((betType) =>
      betStore.updateTiandipengBetsMap({
        play: betType,
        amount: Number(value),
      }),
    )
  }
}

const openBetBottomModal = () => {
  if (!gameStore.isPillarsContinuous) {
    const index = gameStore.getFirstEmptyPillarIndex(TIANZHUPENG_PILLAR_COUNT)
    if (index < 0) return
    toast.error(t('shuangmianDashboard.reselectPillar', { pillar: t(`number.${index + 1}`) }), {
      closeButton: h('img', { src: toastCloseIcon }),
    })
    return
  }

  betBottomModalOpen.value = true
  focusBetType(activeBetTypes.value[0])
}

const clearBetBottomModal = () => {
  betStore.tiandipengBetsMap.clear()
  numpadRef.value?.clear()
  focusBetType()
}

const confirmBetBottomModal = () => {
  betResultModalRef.value?.resetRspOrders()
  // TODO remove any
  betReqMsg.value = betStore.postBetsToWs({ isTest: true }) as any
  betReqMsg.value?.data.orders.length && betResultModalRef.value?.showModal()
  betBottomModalOpen.value = false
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

const showBetConfirmModal = () => {
  betBottomModalOpen.value = false
  betResultModalRef.value?.showModal()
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

const closeConfirmModal = () => {
  cancelBetConfirmModal()
  toggleBetBottomModal(false)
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
        showBetConfirmModal()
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
        closeConfirmModal()
        gameStore.resetNumberPickers()
        betResultModalRef.value?.close()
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
    gameStore.clearAllPillarsNumbers()
    betStore.tiandipengBetsMap.clear()
    gameStore.resetCurrentPillarIndex()
    betStore.resetTiandipengBetsMap()
  },
)

onMounted(() => {
  bindEvents()
  gameStore.clearAllPillarsNumbers()
  betStore.tiandipengBetsMap.clear()
})

onBeforeUnmount(() => {
  gameStore.resetCurrentPillarIndex()
})
</script>

<template>
  <div :class="pickerWrapperClass" class="pb-24">
    <MobileZhupengLikeNumberPickers :active-odds="activeOdds" />
  </div>

  <MobileBetBottomSheet
    :open="pillarBetModalOpen"
    :number-count="gameStore.selectedPillarNumbers.length"
    :disable-clear="gameStore.selectedPillarNumbers.length === 0"
    :show-confirm="gameStore.selectedPillarNumbers.length > 0"
    @clear="gameStore.clearAllPillarsNumbers()"
    @confirm="openBetBottomModal()"
  />
  <MobileBetBottomSheet
    :open="gameStore.hasCurrentPillar"
    :number-count="gameStore.getPillarNumbers().length"
    :confirm-text="$t('mobileSheet.confirmToAddPillar')"
    @clear="gameStore.clearPillarNumbers()"
    @confirm="gameStore.resetCurrentPillarIndex()"
  >
    <template #prepend-show>
      <div
        v-if="selfPlayStore.isTianZhupengLike"
        v-show="gameStore.hasCurrentPillar"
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
      <div v-if="selfPlayStore.isTianLianpeng" class="bg-[#494949] p-2">
        <MobileTiandipengPillarNumberList :index="0" :title="$t('tiandipengPillarPicker.tema')" />
        <MobileTiandipengPillarNumberList
          :index="1"
          :title="$t('tiandipengPillarPicker.zhengma')"
        />
      </div>
      <div v-else-if="selfPlayStore.isTianZhupeng" class="bg-[#494949] p-2">
        <MobileTiandipengPillarNumberList
          v-for="n in TIANZHUPENG_PILLAR_COUNT"
          :key="n"
          :index="n - 1"
          :title="
            n === 1
              ? $t('tiandipengPillarPicker.tema')
              : `${$t('tiandipengPillarPicker.zhu')}${n - 1}`
          "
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
