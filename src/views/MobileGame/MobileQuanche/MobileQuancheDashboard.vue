<script setup lang="ts">
import { computed, h, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'

import {
  ErrorCode,
  QuancheNavId,
  type Order,
  type SocketResponseData,
  type ShuangmianSymbol,
} from '@/types'
import {
  useBetStore,
  useGameStore,
  usePlayStore,
  useSocketStore,
  useQuancheTemaZhengmaPlayStore,
} from '@/stores'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { useIsComponentActive, useFallbackToast } from '@/composables'
import { MobileBetNumpad } from '@/components/MobileBetNumpad'
import toastCloseIcon from '@/assets/images/toast-close-icon.svg'
import { quancheShuangmianPickerItems } from '@/utils/constants'

import MobileBetConfirmModal from '../MobileBetConfirmModal.vue'
import MobileBetErrorModal from '../MobileDanmaBetErrorModal.vue'
import MobileBetBottomSheet from '../MobileBetBottomSheet.vue'
import MobileBetBottomModal from '../MobileBetBottomModal.vue'
import MobileQuancheNavbar from './MobileQuancheNavbar.vue'
import MobileQuancheNumberPickers from './MobileQuancheNumberPickers.vue'
import MobileQuancheBetInput from './MobileQuancheBetInput.vue'
import MobileShuangmianBetInput from '../Shuangmian/MobileShuangmianBetInput.vue'
import MobileShuangmianPickers from '../Shuangmian/MobileShuangmianPickers.vue'

const { t } = useI18n()
const { showErrorToast } = useFallbackToast()
const toast = useToast()

const socketStore = useSocketStore()

const gameStore = useGameStore()
const selfPlayStore = useQuancheTemaZhengmaPlayStore()
const playStore = usePlayStore()
const betStore = useBetStore()

const { isComponentActive } = useIsComponentActive()

const numpadRef = ref<InstanceType<typeof MobileBetNumpad>>()

const betConfirmModalRef = ref<InstanceType<typeof MobileBetConfirmModal>>()

const betErrorModalRef = ref<InstanceType<typeof MobileBetErrorModal>>()

const quancheNavId = ref(QuancheNavId.numbers)

const betBottomSheetOpen = ref(true)

const betBottomModalOpen = ref(false)

const focusedNumber = ref<number>()

const focusedSymbol = ref<string>()

const focusedValue = computed(() => {
  if (quancheNavId.value === QuancheNavId.numbers) {
    if (focusedNumber.value === undefined) return ''
    return betStore.danmaBetsMap.get(focusedNumber.value.toString())?.toString() || ''
  } else {
    if (focusedSymbol.value === undefined) return ''
    return betStore.shuangmianBetsMap.get(focusedSymbol.value as ShuangmianSymbol)?.toString() || ''
  }
})

const focusNumber = (number?: number) => {
  focusedNumber.value = number
}

const focusSymbol = (symbol?: string) => {
  focusedSymbol.value = symbol
}

const handleBetNumpadUpdate = (value: string) => {
  if (quancheNavId.value !== QuancheNavId.shuangmian) {
    if (focusedNumber.value !== undefined) {
      betStore.updateDanmaBetsMap(focusedNumber.value.toString(), Number(value))
    } else {
      selfPlayStore.sortedSelectedNumbers.forEach((number) =>
        betStore.updateDanmaBetsMap(number.toString(), Number(value)),
      )
    }
  } else {
    if (focusedSymbol.value !== undefined) {
      betStore.updateShuangmianBetsMap(focusedSymbol.value as ShuangmianSymbol, Number(value))
    } else {
      selfPlayStore.sortedSelectedSymbols.forEach((symbol) =>
        betStore.updateShuangmianBetsMap(symbol as ShuangmianSymbol, Number(value)),
      )
    }
  }
}

const openBetBottomModal = () => {
  betBottomModalOpen.value = true

  if (quancheNavId.value !== QuancheNavId.shuangmian) {
    focusNumber(selfPlayStore.sortedSelectedNumbers[0])
  } else {
    focusSymbol(selfPlayStore.sortedSelectedSymbols[0])
  }
}

const clearBetBottomModal = () => {
  if (quancheNavId.value !== QuancheNavId.shuangmian) {
    betStore.clearDanmaBetsMap()
    focusNumber()
  } else {
    betStore.clearShuangmianBetsMap()
    focusSymbol()
  }

  betBottomModalOpen.value = false
  numpadRef.value?.clear()
}

const confirmBetBottomModal = () => {
  if (quancheNavId.value !== QuancheNavId.shuangmian) {
    betStore.postBetsToWs({ isTest: true })
  } else if (quancheNavId.value === QuancheNavId.shuangmian) {
    betStore.postBetsToWs({ isTest: true, isShuangmian: true })
  }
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
  if (quancheNavId.value !== QuancheNavId.shuangmian) {
    betStore.postBetsToWs()
  } else if (quancheNavId.value === QuancheNavId.shuangmian) {
    betStore.postBetsToWs({ isShuangmian: true })
  }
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

watch(quancheNavId, (newVal) => {
  if (newVal === QuancheNavId.numbers) {
    selfPlayStore.clearSelectedSymbols()
  }
  if (newVal === QuancheNavId.shuangmian) {
    selfPlayStore.clearSelectedNumbers()
  }
})
</script>

<template>
  <div class="pb-16">
    <MobileQuancheNavbar v-model="quancheNavId" />
    <MobileQuancheNumberPickers v-show="quancheNavId !== QuancheNavId.shuangmian" />
    <MobileShuangmianPickers
      v-show="quancheNavId === QuancheNavId.shuangmian"
      :items="quancheShuangmianPickerItems"
    />
  </div>

  <MobileBetBottomSheet
    :open="
      betBottomSheetOpen &&
      (quancheNavId !== QuancheNavId.shuangmian
        ? !!selfPlayStore.selectedNumbersSet.size
        : !!selfPlayStore.selectedSymbolsSet.size)
    "
    :number-count="
      quancheNavId !== QuancheNavId.shuangmian
        ? selfPlayStore.selectedNumbersSet.size
        : selfPlayStore.selectedSymbolsSet.size
    "
    @confirm="openBetBottomModal()"
    @clear="
      quancheNavId !== QuancheNavId.shuangmian
        ? selfPlayStore.clearSelectedNumbers()
        : selfPlayStore.clearSelectedSymbols()
    "
  />

  <MobileBetBottomModal
    :open="betBottomModalOpen"
    :count="
      quancheNavId !== QuancheNavId.shuangmian
        ? selfPlayStore.selectedNumbersSet.size
        : selfPlayStore.selectedSymbolsSet.size
    "
    :amount="
      quancheNavId !== QuancheNavId.shuangmian
        ? betStore.totalDanmaBetsUnits
        : betStore.totalShuangmianBetsUnits
    "
    @clear="clearBetBottomModal()"
    @confirm="confirmBetBottomModal()"
    @update:open="toggleBetBottomModal($event)"
  >
    <template #subtitle>
      {{ $t(`play.${playStore.currentMainPlayId}`) }}
      -
      {{ $t(`quancheNav.${quancheNavId}`) }}
    </template>

    <template #bet-input-list>
      <div class="grid grid-cols-2 gap-2.5 p-2.5">
        <template v-if="quancheNavId !== QuancheNavId.shuangmian">
          <MobileQuancheBetInput
            :number="number"
            :focused="focusedNumber === number"
            @input-focus="focusNumber(number)"
            @input-click="focusNumber(number)"
            v-for="number in selfPlayStore.sortedSelectedNumbers"
            :key="number"
          />
        </template>
        <template v-else>
          <MobileShuangmianBetInput
            v-for="symbol in selfPlayStore.sortedSelectedSymbols"
            :key="symbol"
            :symbol="symbol"
            :focused="focusedSymbol === symbol"
            :bet-units="betStore.shuangmianBetsMap.get(symbol as ShuangmianSymbol) || 0"
            @input-focus="focusSymbol(symbol)"
            @input-click="focusSymbol(symbol)"
          />
        </template>
      </div>
    </template>

    <template #bet-numpad>
      <MobileBetNumpad
        ref="numpadRef"
        :external-value="focusedValue"
        :focused="
          quancheNavId !== QuancheNavId.shuangmian
            ? focusedNumber === undefined
            : focusedSymbol === undefined
        "
        @update="handleBetNumpadUpdate"
        @input-focus="quancheNavId !== QuancheNavId.shuangmian ? focusNumber() : focusSymbol()"
        @input-click="quancheNavId !== QuancheNavId.shuangmian ? focusNumber() : focusSymbol()"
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
      {{ $t(`quancheNav.${quancheNavId}`) }}
    </template>
  </MobileBetConfirmModal>

  <MobileBetErrorModal ref="betErrorModalRef" @close="closeBetErrorModal" />
</template>
