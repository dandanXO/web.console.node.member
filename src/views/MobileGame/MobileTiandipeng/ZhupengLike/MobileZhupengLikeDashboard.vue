<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'
import { computed, h, onMounted, onBeforeUnmount, ref, watch } from 'vue'

import {
  ErrorCode,
  type Order,
  type SocketResponseData,
  type TiandipengBetCountType,
} from '@/types'
import { useGameStore, useSocketStore } from '@/stores'
import { ZHUPENG_PILLAR_COUNT } from '@/utils/constants'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { useIsComponentActive } from '@/composables'
import { MobileBetNumpad } from '@/components/MobileBetNumpad'
import toastCloseIcon from '@/assets/images/toast-close-icon.svg'
import MobileBetBottomSheet from '../../MobileBetBottomSheet.vue'
import MobileBetConfirmModal from '../../MobileBetConfirmModal.vue'
import MobileBetErrorModal from '../../MobileBetErrorModal.vue'
import MobileBetBottomModal from '../../MobileBetBottomModal.vue'
import MobileTiandipengBetInput from '../MobileTiandipengBetInput.vue'
import MobileTiandipengPillarNumberList from '../MobileTiandipengPillarNumberList.vue'
import MobileZhupengLikeNumberPickers from './MobileZhupengLikeNumberPickers.vue'

const { t } = useI18n()

const toast = useToast()

const socketStore = useSocketStore()

const gameStore = useGameStore()

const { isComponentActive } = useIsComponentActive()

const numpadRef = ref<InstanceType<typeof MobileBetNumpad>>()

const betConfirmModalRef = ref<InstanceType<typeof MobileBetConfirmModal>>()

const betErrorModalRef = ref<InstanceType<typeof MobileBetErrorModal>>()

const betBottomModalOpen = ref(false)

const activeOdds = ref<TiandipengBetCountType>('TIANDIPENG2')

const focusedBetType = ref<TiandipengBetCountType>()

const activeBetTypes = computed<TiandipengBetCountType[]>(() => {
  // TODO: 加上特串
  return ['TIANDIPENG2', 'TIANDIPENG3', 'TIANDIPENG4']
})

const focusedValue = computed(() => {
  if (focusedBetType.value === undefined) return ''
  return gameStore.tiandipengAmountBetsMap.get(focusedBetType.value)?.toString() || ''
})

const pickerWrapperClass = computed(() => {
  if (gameStore.isZhupeng)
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
  if (gameStore.isZhupeng) return !gameStore.hasCurrentPillar
  return !!gameStore.selectedPillarNumbers.length
})

const focusBetType = (betType?: TiandipengBetCountType) => {
  focusedBetType.value = betType
}

const handleBetNumpadUpdate = (value: string) => {
  if (focusedBetType.value !== undefined) {
    gameStore.updateTiandipengBetAmount({
      play: focusedBetType.value,
      amount: Number(value),
    })
  } else {
    activeBetTypes.value.forEach((betType) =>
      gameStore.updateTiandipengBetAmount({
        play: betType,
        amount: Number(value),
      }),
    )
  }
}

const openBetBottomModal = () => {
  if (!gameStore.isPillarsContinuous) {
    const index = gameStore.getFirstEmptyPillarIndex(ZHUPENG_PILLAR_COUNT)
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
  gameStore.tiandipengAmountBetsMap.clear()
  numpadRef.value?.clear()
  focusBetType()
}

const confirmBetBottomModal = () => {
  // TODO: 星碰串接
  gameStore.postCurrentBetsToWs({ isTest: true })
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

const toastError = () => {
  toast.error(t('shuangmianDashboard.betFailed'), {
    closeButton: h('img', { src: toastCloseIcon }),
  })
}

const showBetConfirmModal = () => {
  betBottomModalOpen.value = false
  betConfirmModalRef.value?.showModal()
}

const confirmBetConfirmModal = () => {
  gameStore.postCurrentBetsToWs()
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
        toastError()
      }
    } else {
      // 正式單
      if (data.err === ErrorCode.success) {
        toastSuccess()
        toggleBetBottomModal(false)
        gameStore.clearSelectedNumbers()
        closeConfirmModal()
      } else {
        toastError()
      }
    }
  })
}

watch(
  () => gameStore.currentTiandipengNavId,
  () => {
    gameStore.clearAllPillarsNumbers()
    gameStore.tiandipengAmountBetsMap.clear()
    gameStore.resetCurrentPillarIndex()
  },
)

onMounted(() => {
  bindEvents()
  gameStore.clearAllPillarsNumbers()
  gameStore.tiandipengAmountBetsMap.clear()
})

onBeforeUnmount(() => {
  gameStore.resetCurrentPillarIndex()
})
</script>

<template>
  <div :class="pickerWrapperClass">
    <MobileZhupengLikeNumberPickers />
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
        v-if="gameStore.isZhupeng"
        v-show="gameStore.hasCurrentPillar"
        class="flex items-center justify-between bg-[#494949] p-1.5"
      >
        <button
          class="btn h-6 min-h-fit rounded-[100px] border-none px-[10px] py-[4px] text-[13px] font-[700] text-white"
          :class="{ 'btn-primary': activeOdds === betType }"
          @click="activeOdds = betType"
          v-for="betType in activeBetTypes"
          :key="betType"
        >
          {{ $t(`tiandipengBetCountType.${betType}`) + $t('numberPicker.odds') }}
        </button>
      </div>
    </template>
  </MobileBetBottomSheet>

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
      {{ $t(`play.${gameStore.currentPlayId}`) }}
      -
      {{ $t(`tiandipengSubPlay.${gameStore.currentTiandipengNavId}`) }}
    </template>

    <template #bet-number-list>
      <div v-if="gameStore.isZhupeng" class="bg-[#494949] p-2">
        <MobileTiandipengPillarNumberList
          v-for="n in ZHUPENG_PILLAR_COUNT"
          :key="n"
          :index="n - 1"
        />
      </div>
      <div v-else-if="gameStore.isShuangxingLianzhupeng" class="bg-[#494949] p-2">
        <MobileTiandipengPillarNumberList
          :index="0"
          :title="$t('tiandipengPillarPicker.lian2xing')"
        />
        <MobileTiandipengPillarNumberList
          :index="1"
          :title="$t('tiandipengPillarPicker.zhu3xing')"
        />
      </div>
      <div v-else-if="gameStore.isShuanglianpeng" class="bg-[#494949] p-2">
        <MobileTiandipengPillarNumberList
          :index="0"
          :title="$t('tiandipengPillarPicker.lian2xing')"
        />
        <MobileTiandipengPillarNumberList
          :index="1"
          :title="$t('tiandipengPillarPicker.lian2xing')"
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

  <MobileBetConfirmModal
    ref="betConfirmModalRef"
    @confirm="confirmBetConfirmModal"
    @cancel="cancelBetConfirmModal"
  >
    <template #title>
      {{ gameStore.currentGameInfo?.name }}
      <span class="mx-1 font-bold text-wave-blue">{{ gameStore.currentGameInfo?.span?.code }}</span>
      {{ $t('gameNav.span') }}
    </template>

    <template #subtitle>
      {{ $t(`play.${gameStore.currentPlayId}`) }}
      -
      {{ $t(`tiandipengSubPlay.${gameStore.currentTiandipengNavId}`) }}
    </template>
  </MobileBetConfirmModal>

  <MobileBetErrorModal ref="betErrorModalRef" @close="closeBetErrorModal" />
</template>
