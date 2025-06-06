<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'
import { computed, h, onMounted } from 'vue'

import { padLeadingZero } from '@/utils/numbers'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { ErrorCode, type Order, type SocketResponseData } from '@/types'
import {
  useBetStore,
  useGameStore,
  usePlayStore,
  useSocketStore,
  useTaihaoPlayStore,
} from '@/stores'
import { useIsComponentActive, useFallbackToast } from '@/composables'
import { MobileBetNumpad } from '@/components/MobileBetNumpad'
import toastCloseIcon from '@/assets/images/toast-close-icon.svg'
import MobileBetConfirmModal from '../MobileBetConfirmModal.vue'
import MobileBetErrorModal from '../MobileDanmaBetErrorModal.vue'
import MobileBetBottomSheet from '../MobileBetBottomSheet.vue'
import MobileBetBottomModal from '../MobileBetBottomModal.vue'
import MobileTaihaoNavbar from './MobileTaihaoNavbar.vue'
import MobileTaihaoNumberPickers from './MobileTaihaoNumberPickers.vue'
import MobileTaihaoBetInput from './MobileTaihaoBetInput.vue'

const { t } = useI18n()
const toast = useToast()
const { showErrorToast } = useFallbackToast()
const { isComponentActive } = useIsComponentActive()

const socketStore = useSocketStore()
const gameStore = useGameStore()
const playStore = usePlayStore()
const selfPlayStore = useTaihaoPlayStore()
const betStore = useBetStore()

const numpadRef = ref<InstanceType<typeof MobileBetNumpad>>()
const betConfirmModalRef = ref<InstanceType<typeof MobileBetConfirmModal>>()
const betErrorModalRef = ref<InstanceType<typeof MobileBetErrorModal>>()

const betBottomSheetOpen = ref(true)
const betBottomModalOpen = ref(false)
const focusedNumber = ref<number>()

const focusedValue = computed(() => {
  if (focusedNumber.value === undefined) return ''
  return betStore.danmaBetsMap.get(focusedNumber.value.toString())?.toString() || ''
})

const focusNumber = (number?: number) => {
  focusedNumber.value = number
}

const handleBetNumpadUpdate = (value: string) => {
  if (focusedNumber.value !== undefined) {
    betStore.updateDanmaBetsMap(focusedNumber.value.toString(), Number(value))
  } else {
    selfPlayStore.sortedSelectedNumbers.forEach((number) =>
      betStore.updateDanmaBetsMap(number.toString(), Number(value)),
    )
  }
}

const openBetBottomModal = () => {
  betBottomModalOpen.value = true
  focusNumber(selfPlayStore.sortedSelectedNumbers[0])
}

const clearBetBottomModal = () => {
  betStore.clearDanmaBetsMap()
  selfPlayStore.updateTaihaoBetAmount(0)
  numpadRef.value?.clear()
  focusNumber()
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

    // TODO: 等待 ws 整合, 目前 bet 沒有回應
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
        selfPlayStore.clearSelectedNumbers()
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
})
</script>

<template>
  <div class="pb-16">
    <MobileTaihaoNavbar />
    <MobileTaihaoNumberPickers />
  </div>

  <MobileBetBottomSheet
    :open="betBottomSheetOpen && !!selfPlayStore.selectedNumbersSet.size"
    :number-count="selfPlayStore.selectedNumbersSet.size"
    @confirm="openBetBottomModal()"
    @clear="clearBetBottomModal()"
  />

  <MobileBetBottomModal
    :open="betBottomModalOpen"
    :count="selfPlayStore.selectedNumbersSet.size"
    @clear="clearBetBottomModal()"
    @confirm="confirmBetBottomModal()"
    @update:open="toggleBetBottomModal($event)"
  >
    <template #subtitle>
      {{ $t(`play.${playStore.currentMainPlayId}`) }}
    </template>

    <template #bet-number-list>
      <div class="flex flex-wrap items-center justify-center bg-[#494949] p-2">
        <div
          v-for="(number, index) in selfPlayStore.sortedSelectedNumbers"
          :key="number"
          class="font-arial text-[16px] font-bold text-[#FFEC87]"
        >
          <span>{{ padLeadingZero(number, 2) }}</span>
          <span v-if="index < selfPlayStore.sortedSelectedNumbers.length - 1" class="mr-1">,</span>
        </div>
      </div>
    </template>

    <template #bet-input-list>
      <div class="grid grid-cols-2 gap-2.5 p-2.5">
        <MobileTaihaoBetInput
          :number="number"
          :focused="focusedNumber === number"
          @input-focus="focusNumber(number)"
          @input-click="focusNumber(number)"
          v-for="number in selfPlayStore.sortedSelectedNumbers"
          :key="number"
        />
      </div>
    </template>

    <template #bet-numpad>
      <MobileBetNumpad
        ref="numpadRef"
        :external-value="focusedValue"
        :focused="focusedNumber === undefined"
        @update="handleBetNumpadUpdate"
        @input-focus="focusNumber()"
        @input-click="focusNumber()"
      />
    </template>
  </MobileBetBottomModal>

  <!-- TODO 此處還未收到WS回應, 先預留Modal -->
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
    </template>
  </MobileBetConfirmModal>

  <!-- TODO 此處還未收到WS回應, 先預留Modal -->
  <MobileBetErrorModal ref="betErrorModalRef" @close="closeBetErrorModal" />
</template>
