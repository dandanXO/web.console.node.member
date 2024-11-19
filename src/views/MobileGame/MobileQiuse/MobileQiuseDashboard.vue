<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'
import { computed, h, onMounted, ref } from 'vue'

import {
  ErrorCode,
  QiuseNavId,
  QiuseColors,
  QiusePickType,
  type Order,
  type SocketResponseData,
} from '@/types'
import { useGameStore, useSocketStore } from '@/stores'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { useIsComponentActive } from '@/composables'
import { MobileBetNumpad } from '@/components/MobileBetNumpad'
import toastCloseIcon from '@/assets/images/toast-close-icon.svg'
import MobileBetConfirmModal from '../MobileBetConfirmModal.vue'
import MobileBetErrorModal from '../MobileBetErrorModal.vue'
import MobileBetBottomSheet from '../MobileBetBottomSheet.vue'
import MobileBetBottomModal from '../MobileBetBottomModal.vue'
import MobileQiuseNavbar from './MobileQiuseNavbar.vue'
import MobileQiusePickers from './MobileQiusePickers.vue'
import MobileTemaBetInput from './MobileTemaBetInput.vue'
import MobileQiuseBallPickerModal from './MobileQiuseBallPickerModal.vue'

const { t } = useI18n()

const toast = useToast()

const socketStore = useSocketStore()

const gameStore = useGameStore()

const { isComponentActive } = useIsComponentActive()

const numpadRef = ref<InstanceType<typeof MobileBetNumpad>>()

const betConfirmModalRef = ref<InstanceType<typeof MobileBetConfirmModal>>()

const betErrorModalRef = ref<InstanceType<typeof MobileBetErrorModal>>()

const qiuseNavId = ref(QiuseNavId.red)

const betBottomSheetOpen = ref(true)

const betBottomModalOpen = ref(false)

const ballPickerModalOpen = ref(false)

const selectedBall = ref('tema')

const focusedNumber = ref<number>()

const focusedValue = computed(() => {
  if (focusedNumber.value === undefined) return ''
  return gameStore.numberPickerBetsMap.get(focusedNumber.value)?.toString() || ''
})

const focusNumber = (number?: number) => {
  focusedNumber.value = number
}

const handleBetNumpadUpdate = (value: string) => {
  if (focusedNumber.value !== undefined) {
    gameStore.updateNumberPickerBet({
      number: focusedNumber.value,
      units: Number(value),
    })
  } else {
    gameStore.sortedSelectedNumbers.forEach((number) =>
      gameStore.updateNumberPickerBet({
        number,
        units: Number(value),
      }),
    )
  }
}

const openBetBottomModal = () => {
  betBottomModalOpen.value = true
  focusNumber(gameStore.sortedSelectedNumbers[0])
}

const clearBetBottomModal = () => {
  gameStore.clearNumberPickerBets()
  numpadRef.value?.clear()
  focusNumber()
}

const confirmBetBottomModal = () => {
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
  betBottomSheetOpen.value = false
  betBottomModalOpen.value = false
  betConfirmModalRef.value?.showModal()
}

const confirmBetConfirmModal = () => {
  gameStore.postCurrentBetsToWs()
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

onMounted(() => {
  bindEvents()
})
</script>

<template>
  <MobileQiuseNavbar v-model="qiuseNavId" @open-ball-picker-modal="ballPickerModalOpen = true" />

  <MobileQiusePickers :color="QiuseColors.red" :tab-index="1" :pick-type="QiusePickType.general" />

  <MobileBetBottomSheet
    :open="betBottomSheetOpen && !!gameStore.selectedNumbersSet.size"
    @confirm="openBetBottomModal()"
  />

  <MobileQiuseBallPickerModal v-model:selectedBall="selectedBall" :open="ballPickerModalOpen" />

  <MobileBetBottomModal
    :open="betBottomModalOpen"
    @clear="clearBetBottomModal()"
    @confirm="confirmBetBottomModal()"
    @update:open="toggleBetBottomModal($event)"
  >
    <template #subtitle>
      {{ $t(`play.${gameStore.currentPlayId}`) }}
      -
      {{ $t(`qiuse.${qiuseNavId}`) }}
    </template>

    <template #bet-input-list>
      <div class="grid grid-cols-2 gap-2.5 p-2.5">
        <MobileTemaBetInput
          :number="number"
          :focused="focusedNumber === number"
          @input-focus="focusNumber(number)"
          @input-click="focusNumber(number)"
          v-for="number in gameStore.sortedSelectedNumbers"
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
      {{ $t(`qiuse.${qiuseNavId}`) }}
    </template>
  </MobileBetConfirmModal>

  <MobileBetErrorModal ref="betErrorModalRef" @close="closeBetErrorModal" />
</template>
