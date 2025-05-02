<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'
import { computed, h, onMounted, ref } from 'vue'

import {
  ErrorCode,
  type Order,
  type SocketResponseData,
  type TiandipengBetCountType,
} from '@/types'
import {
  useBetStore,
  useGameStore,
  usePlayStore,
  useSocketStore,
  useTiandipengPlayStore,
} from '@/stores'
import { padLeadingZero } from '@/utils/numbers'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { useIsComponentActive, useFallbackToast } from '@/composables'
import { MobileBetNumpad } from '@/components/MobileBetNumpad'
import toastCloseIcon from '@/assets/images/toast-close-icon.svg'
import MobileBetConfirmModal from '../../MobileBetConfirmModal.vue'
import MobileBetErrorModal from '../../MobileDanmaBetErrorModal.vue'
import MobileBetBottomSheet from '../../MobileBetBottomSheet.vue'
import MobileBetBottomModal from '../../MobileBetBottomModal.vue'
import MobileTiandipengBetInput from '../MobileTiandipengBetInput.vue'
import MobileLianpengNumberPickers from './MobileLianpengNumberPickers.vue'

const activeBetTypes: TiandipengBetCountType[] = ['TIANDIPENG2', 'TIANDIPENG3', 'TIANDIPENG4']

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

const betConfirmModalRef = ref<InstanceType<typeof MobileBetConfirmModal>>()

const betErrorModalRef = ref<InstanceType<typeof MobileBetErrorModal>>()

const betBottomSheetOpen = ref(true)

const betBottomModalOpen = ref(false)

const activeOdds = ref<TiandipengBetCountType>('TIANDIPENG2')

const focusedBetType = ref<TiandipengBetCountType>()

const focusedValue = computed(() => {
  if (focusedBetType.value === undefined) return ''
  return gameStore.tiandipengAmountBetsMap.get(focusedBetType.value)?.toString() || ''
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
    activeBetTypes.forEach((betType) =>
      gameStore.updateTiandipengBetAmount({
        play: betType,
        amount: Number(value),
      }),
    )
  }
}

const openBetBottomModal = () => {
  betBottomModalOpen.value = true
  focusBetType(activeBetTypes[0])
}

const clearBetBottomModal = () => {
  gameStore.tiandipengAmountBetsMap.clear()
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
  betBottomSheetOpen.value = false
  betBottomModalOpen.value = false
  betConfirmModalRef.value?.showModal()
}

const confirmBetConfirmModal = () => {
  betStore.postBetsToWs()
}

const cancelBetConfirmModal = () => {
  betBottomModalOpen.value = true
  betBottomSheetOpen.value = true
  betConfirmModalRef.value?.close()
}

const closeConfirmModal = () => {
  cancelBetConfirmModal()
  toggleBetBottomModal(false)
}

const showBetErrorModal = () => {
  betBottomSheetOpen.value = false
  betBottomModalOpen.value = false
  betErrorModalRef.value?.showModal()
}

const closeBetErrorModal = () => {
  betBottomSheetOpen.value = true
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

onMounted(() => {
  bindEvents()
  gameStore.clearSelectedNumbers()
  gameStore.tiandipengAmountBetsMap.clear()
})
</script>

<template>
  <div class="pb-24">
    <MobileLianpengNumberPickers :active-odds="activeOdds" />
  </div>

  <!-- FIXME: number-count source need to update to Tiandipeng's count -->
  <MobileBetBottomSheet
    :open="betBottomSheetOpen && !!gameStore.selectedNumbersSet.size"
    :number-count="gameStore.selectedNumbersSet.size"
    @confirm="openBetBottomModal()"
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
      {{ $t(`play.${playStore.currentMainPlayId}`) }}
      -
      {{ $t(`tiandipengSubPlay.${selfPlayStore.currentTiandipengNavId}`) }}
    </template>

    <template #bet-number-list>
      <div class="flex flex-wrap items-center justify-center bg-[#494949] p-2">
        <div
          v-for="(number, index) in gameStore.sortedSelectedNumbers"
          :key="number"
          class="font-arial text-[16px] font-bold text-[#FFEC87]"
        >
          <span>{{ padLeadingZero(number, 2) }}</span>
          <span v-if="index < gameStore.sortedSelectedNumbers.length - 1" class="mr-1">,</span>
        </div>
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
  </MobileBetConfirmModal>

  <MobileBetErrorModal ref="betErrorModalRef" @close="closeBetErrorModal" />
</template>
