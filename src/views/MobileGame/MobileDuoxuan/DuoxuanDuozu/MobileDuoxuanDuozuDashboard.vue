<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'
import { computed, h, onMounted, onBeforeUnmount, ref, watch } from 'vue'

import { ErrorCode, type Order, type SocketResponseData, type XingpengBetCountType } from '@/types'
import {
  useBetStore,
  useDuoxuanPlayStore,
  useGameStore,
  usePlayStore,
  useSocketStore,
} from '@/stores'
import { DUOXUANBUZHONG_DUOZU_PILLAR_COUNT } from '@/utils/constants'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { useIsComponentActive, useFallbackToast } from '@/composables'
import { MobileBetNumpad } from '@/components/MobileBetNumpad'
import toastCloseIcon from '@/assets/images/toast-close-icon.svg'
import MobileBetBottomSheet from '../../MobileBetBottomSheet.vue'
import MobileBetConfirmModal from '../../MobileBetConfirmModal.vue'
import MobileBetErrorModal from '../../MobileDanmaBetErrorModal.vue'
import MobileBetBottomModal from '../../MobileBetBottomModal.vue'
import MobileXingpengBetInput from '../MobileXingpengBetInput.vue'
import MobileDuoxuanDuozuNumberPickers from './MobileDuoxuanDuozuNumberPickers.vue'

const { t } = useI18n()
const { showErrorToast } = useFallbackToast()
const toast = useToast()

const socketStore = useSocketStore()

const gameStore = useGameStore()
const playStore = usePlayStore()
const selfPlayStore = useDuoxuanPlayStore()
const betStore = useBetStore()

const { isComponentActive } = useIsComponentActive()

const numpadRef = ref<InstanceType<typeof MobileBetNumpad>>()

const betConfirmModalRef = ref<InstanceType<typeof MobileBetConfirmModal>>()

const betErrorModalRef = ref<InstanceType<typeof MobileBetErrorModal>>()

const betBottomModalOpen = ref(false)

const focusedBetType = ref<XingpengBetCountType>()

const activeBetTypes = computed<XingpengBetCountType[]>(() => {
  return []
})

const focusedValue = computed(() => {
  if (focusedBetType.value === undefined) return ''
  return gameStore.xingpengAmountBetsMap.get(focusedBetType.value)?.toString() || ''
})

const pickerWrapperClass = computed(() => {
  if (selfPlayStore.isDuoxuanDuozu)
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
  if (selfPlayStore.isDuoxuanDuozu) return !gameStore.hasCurrentPillar
  return !!gameStore.selectedPillarNumbers.length
})

const focusBetType = (betType?: XingpengBetCountType) => {
  focusedBetType.value = betType
}

const handleBetNumpadUpdate = (value: string) => {
  if (focusedBetType.value !== undefined) {
    gameStore.updateXingpengBetAmount({
      play: focusedBetType.value,
      amount: Number(value),
    })
  } else {
    activeBetTypes.value.forEach((betType) =>
      gameStore.updateXingpengBetAmount({
        play: betType,
        amount: Number(value),
      }),
    )
  }
}

const openBetBottomModal = () => {
  if (!gameStore.isPillarsContinuous) {
    const index = gameStore.getFirstEmptyPillarIndex(DUOXUANBUZHONG_DUOZU_PILLAR_COUNT)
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
  gameStore.xingpengAmountBetsMap.clear()
  numpadRef.value?.clear()
  focusBetType()
}

const confirmBetBottomModal = () => {
  betStore.postBetsToWs({ isTest: true })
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
  betConfirmModalRef.value?.showModal()
}

const confirmBetConfirmModal = () => {
  betStore.postBetsToWs()
}

const cancelBetConfirmModal = () => {
  betBottomModalOpen.value = true
  betConfirmModalRef.value?.close()
}

const closeConfirmModal = () => {
  cancelBetConfirmModal()
  toggleBetBottomModal(false)
}

const showBetErrorModal = () => {
  betBottomModalOpen.value = false
  betErrorModalRef.value?.showModal()
}

const closeBetErrorModal = () => {
  betBottomModalOpen.value = true
  betErrorModalRef.value?.close()
}

const bindEvents = () => {
  socketStore.on('RSP.POST.bet', (data: SocketResponseData<{ test: boolean; orders: Order[] }>) => {
    if (!isComponentActive.value) return

    if (data.msg.test) {
      // 測試單
      if (data.err === ErrorCode.success) {
        showBetConfirmModal()
      } else if (isErrorCodeWithinSeries(data.err, ErrorCode.bet)) {
        showBetErrorModal()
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
        toggleBetBottomModal(false)
        gameStore.clearSelectedNumbers()
        closeConfirmModal()
      } else {
        showErrorToast({
          code: data.msg.code || data.err,
          options: {
            closeButton: h('img', { src: toastCloseIcon }),
          },
        })
      }
    }
  })
}

watch(
  () => gameStore.currentXingpengNavId,
  () => {
    gameStore.clearAllPillarsNumbers()
    gameStore.xingpengAmountBetsMap.clear()
    gameStore.resetCurrentPillarIndex()
  },
)

onMounted(() => {
  bindEvents()
  gameStore.clearAllPillarsNumbers()
  gameStore.xingpengAmountBetsMap.clear()
})

onBeforeUnmount(() => {
  gameStore.resetCurrentPillarIndex()
})
</script>

<template>
  <div :class="pickerWrapperClass">
    <MobileDuoxuanDuozuNumberPickers />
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
  />

  <!-- TODO: count, amount 需要計算 -->
  <MobileBetBottomModal
    :amount="0"
    :open="betBottomModalOpen"
    :count="activeBetTypes.length"
    @clear="clearBetBottomModal()"
    @confirm="confirmBetBottomModal()"
    @update:open="toggleBetBottomModal($event)"
  >
    <template #subtitle>
      {{ $t(`play.${playStore.currentMainPlayId}`) }}
      -
      {{ $t(`xingpengSubPlay.${gameStore.currentXingpengNavId}`) }}
    </template>

    <template #bet-number-list> </template>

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

  <MobileBetConfirmModal
    ref="betConfirmModalRef"
    @confirm="confirmBetConfirmModal"
    @cancel="cancelBetConfirmModal"
  >
    <template #title>
      {{ gameStore.currentGameSetting?.name }}
      <span class="mx-1 font-bold text-wave-blue">{{
        gameStore.currentGameSetting?.span?.code
      }}</span>
      {{ $t('gameNav.span') }}
    </template>

    <template #subtitle>
      {{ $t(`play.${playStore.currentMainPlayId}`) }}
      -
      {{ $t(`xingpengSubPlay.${gameStore.currentXingpengNavId}`) }}
    </template>
  </MobileBetConfirmModal>

  <MobileBetErrorModal ref="betErrorModalRef" @close="closeBetErrorModal" />
</template>
