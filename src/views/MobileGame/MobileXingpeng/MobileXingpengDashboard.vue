<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'
import { computed, h, onMounted, ref } from 'vue'

import { ErrorCode, type Order, type SocketResponseData, type XingpengBetCountType } from '@/types'
import { useGameStore, useSocketStore } from '@/stores'
import { padLeadingZero } from '@/utils/numbers'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { useIsComponentActive } from '@/composables'
import { MobileBetNumpad } from '@/components/MobileBetNumpad'
import toastCloseIcon from '@/assets/images/toast-close-icon.svg'
import MobileBetConfirmModal from '../MobileBetConfirmModal.vue'
import MobileBetErrorModal from '../MobileBetErrorModal.vue'
import MobileBetBottomSheet from '../MobileBetBottomSheet.vue'
import MobileBetBottomModal from '../MobileBetBottomModal.vue'
import MobileXingpengNavbar from './MobileXingpengNavbar.vue'
import MobileXingpengSubPlayPickerModal from './MobileXingpengSubPlayPickerModal.vue'
import MobileLianpengNumberPickers from './MobileLianpengNumberPickers.vue'
import MobileZhupengNumberPickers from './MobileZhupengNumberPickers.vue'
import MobileXingpengBetInput from './MobileXingpengBetInput.vue'

const activeBetTypes: XingpengBetCountType[] = ['2XING', '3XING', '4XING', '5XING']

const { t } = useI18n()

const toast = useToast()

const socketStore = useSocketStore()

const gameStore = useGameStore()

const { isComponentActive } = useIsComponentActive()

const numpadRef = ref<InstanceType<typeof MobileBetNumpad>>()

const betConfirmModalRef = ref<InstanceType<typeof MobileBetConfirmModal>>()

const betErrorModalRef = ref<InstanceType<typeof MobileBetErrorModal>>()

const subPlayPickerModalOpen = ref(false)

const expressPickerPanelOpen = ref(false)

const betBottomSheetOpen = ref(true)

const betBottomModalOpen = ref(false)

const activeOdds = ref<XingpengBetCountType>('2XING')

const focusedBetType = ref<XingpengBetCountType>()

const focusedValue = computed(() => {
  if (focusedBetType.value === undefined) return ''
  return gameStore.xingpengAmountBetsMap.get(focusedBetType.value)?.toString() || ''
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
    activeBetTypes.forEach((betType) =>
      gameStore.updateXingpengBetAmount({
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
  gameStore.xingpengAmountBetsMap.clear()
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
  <MobileXingpengNavbar
    @open-sub-play-picker-modal="subPlayPickerModalOpen = true"
    @open-express-picker-panel="expressPickerPanelOpen = true"
  />

  <MobileXingpengSubPlayPickerModal v-model="subPlayPickerModalOpen" />

  <MobileLianpengNumberPickers v-if="gameStore.isLianpeng" />
  <MobileZhupengNumberPickers v-else-if="gameStore.isZhupeng" />

  <MobileBetBottomSheet
    :open="betBottomSheetOpen && !!gameStore.selectedNumbersSet.size"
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
          {{ $t(`xingpengBetCountType.${betType}`) + $t('numberPicker.odds') }}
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
      {{ $t(`xingpengSubPlay.${gameStore.currentXingpengNavId}`) }}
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
      {{ gameStore.currentGameInfo?.name }}
      <span class="mx-1 font-bold text-wave-blue">{{ gameStore.currentGameInfo?.span?.code }}</span>
      {{ $t('gameNav.span') }}
    </template>

    <template #subtitle>
      {{ $t(`play.${gameStore.currentPlayId}`) }}
      -
      {{ $t(`xingpengSubPlay.${gameStore.currentXingpengNavId}`) }}
    </template>
  </MobileBetConfirmModal>

  <MobileBetErrorModal ref="betErrorModalRef" @close="closeBetErrorModal" />
</template>
