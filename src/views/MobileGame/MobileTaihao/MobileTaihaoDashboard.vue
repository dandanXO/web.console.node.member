<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'
import { computed, h, onMounted } from 'vue'

import { padLeadingZero } from '@/utils/numbers'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { ErrorCode, type Order, type SocketResponseData } from '@/types'
import { useGameStore, useSocketStore } from '@/stores'
import { useIsComponentActive } from '@/composables'
import { MobileBetNumpad } from '@/components/MobileBetNumpad'
import toastCloseIcon from '@/assets/images/toast-close-icon.svg'
import MobileBetConfirmModal from '../MobileBetConfirmModal.vue'
import MobileBetErrorModal from '../MobileBetErrorModal.vue'
import MobileBetBottomSheet from '../MobileBetBottomSheet.vue'
import MobileBetBottomModal from '../MobileBetBottomModal.vue'
import MobileTaihaoNavbar from './MobileTaihaoNavbar.vue'
import MobileTaihaoNumberPickers from './MobileTaihaoNumberPickers.vue'
import MobileTaihaoBetInput from './MobileTaihaoBetInput.vue'

const { t } = useI18n()
const toast = useToast()
const socketStore = useSocketStore()
const gameStore = useGameStore()
const { isComponentActive } = useIsComponentActive()

const selectedLines = ref([])
const selectedTens = ref([])
const selectedOnes = ref([])

const numpadRef = ref<InstanceType<typeof MobileBetNumpad>>()
const betConfirmModalRef = ref<InstanceType<typeof MobileBetConfirmModal>>()
const betErrorModalRef = ref<InstanceType<typeof MobileBetErrorModal>>()

const betBottomSheetOpen = ref(true)
const betBottomModalOpen = ref(false)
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
  selectedLines.value = []
  selectedTens.value = []
  selectedOnes.value = []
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

    // TODO: 等待 ws 整合, 目前 bet 沒有回應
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
  <div class="pb-16">
    <MobileTaihaoNavbar
      v-model:selected-lines="selectedLines"
      v-model:selected-tens="selectedTens"
      v-model:selected-ones="selectedOnes"
    />
    <MobileTaihaoNumberPickers
      v-model:selected-lines="selectedLines"
      v-model:selected-tens="selectedTens"
      v-model:selected-ones="selectedOnes"
    />
  </div>

  <MobileBetBottomSheet
    :open="betBottomSheetOpen && !!gameStore.selectedNumbersSet.size"
    @confirm="openBetBottomModal()"
    @clear="clearBetBottomModal()"
  />

  <MobileBetBottomModal
    :open="betBottomModalOpen"
    @clear="clearBetBottomModal()"
    @confirm="confirmBetBottomModal()"
    @update:open="toggleBetBottomModal($event)"
  >
    <template #subtitle>
      {{ $t(`play.${gameStore.currentPlayId}`) }}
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
      <div class="grid grid-cols-2 gap-2.5 p-2.5">
        <MobileTaihaoBetInput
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

  <!-- TODO 此處還未收到WS回應, 先預留Modal -->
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
    </template>
  </MobileBetConfirmModal>

  <!-- TODO 此處還未收到WS回應, 先預留Modal -->
  <MobileBetErrorModal ref="betErrorModalRef" @close="closeBetErrorModal" />
</template>
