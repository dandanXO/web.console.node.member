<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { padLeadingZero } from '@/utils/numbers'
import { useBetStore, useGameStore, usePlayStore, useTewei3PlayStore } from '@/stores'
import { MobileBetNumpad } from '@/components/MobileBetNumpad'
import MobileBetConfirmModal from '../MobileBetConfirmModal.vue'
import MobileBetErrorModal from '../MobileDanmaBetErrorModal.vue'
import MobileBetBottomSheet from '../MobileBetBottomSheet.vue'
import MobileBetBottomModal from '../MobileBetBottomModal.vue'
import MobileTewei3Navbar from './MobileTewei3Navbar.vue'
import MobileTewei3LinePickerModal from './MobileTewei3LinePickerModal.vue'
import MobileTewei3NumberPickers from './MobileTewei3NumberPickers.vue'
import MobileTewei3BetInput from './MobileTewei3BetInput.vue'
import { useMobileBetUiEvents } from '@/composables'

const { t } = useI18n()

const gameStore = useGameStore()
const playStore = usePlayStore()
const selfPlayStore = useTewei3PlayStore()
const betStore = useBetStore()

const linePanelExpanded = ref(false)
const selectedTewei3Line = ref(0)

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
  selfPlayStore.updateTewei3BetAmount(0)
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

const { bindMobileBetUiEvents } = useMobileBetUiEvents({
  onTestBetSuccess: () => {
    showBetConfirmModal()
  },
  onTestBetError: () => {
    showBetErrorModal()
  },
  onPostBetSuccess: () => {
    toggleBetBottomModal(false)
    selfPlayStore.clearSelectedNumbers()
    closeConfirmModal()
  },
})

onMounted(() => {
  bindMobileBetUiEvents()
})
</script>

<template>
  <div class="pb-20">
    <MobileTewei3Navbar
      v-model:linePanelExpanded="linePanelExpanded"
      :selectedTewei3Line="selectedTewei3Line"
    />
    <MobileTewei3LinePickerModal
      v-model:linePanelExpanded="linePanelExpanded"
      v-model:selectedTewei3Line="selectedTewei3Line"
    />
    <MobileTewei3NumberPickers :selectedTewei3Line="selectedTewei3Line" />
  </div>
  <MobileBetBottomSheet
    :open="betBottomSheetOpen && !!selfPlayStore.selectedNumbersSet.size"
    :number-count="selfPlayStore.selectedNumbersSet.size"
    @confirm="openBetBottomModal()"
    @clear="selfPlayStore.clearSelectedNumbers()"
  />

  <MobileBetBottomModal
    :open="betBottomModalOpen"
    :count="selfPlayStore.selectedNumbersSet.size"
    @clear="clearBetBottomModal()"
    @confirm="confirmBetBottomModal()"
    @update:open="toggleBetBottomModal($event)"
  >
    <template #subtitle> {{ $t(`play.${playStore.currentMainPlayId}`) }} </template>

    <template #bet-number-list>
      <div class="flex flex-wrap items-center justify-center bg-[#494949] p-2">
        <div
          v-for="(number, index) in selfPlayStore.sortedSelectedNumbers"
          :key="number"
          class="font-arial text-[16px] font-bold text-[#FFEC87]"
        >
          <span>{{ padLeadingZero(number, 3) }}</span>
          <span v-if="index < selfPlayStore.sortedSelectedNumbers.length - 1" class="mr-1">,</span>
        </div>
      </div>
    </template>

    <template #bet-input-list>
      <div class="p-2.5">
        <MobileTewei3BetInput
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
