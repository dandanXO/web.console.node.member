<script setup lang="ts">
import { computed, h, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'

import {
  ErrorCode,
  TemaNavId,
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
import { temaZhengmaShuangmianPickerItems } from '@/utils/constants'

import MobileBetConfirmModal from '../MobileBetConfirmModal.vue'
import MobileBetErrorModal from '../MobileDanmaBetErrorModal.vue'
import MobileBetBottomSheet from '../MobileBetBottomSheet.vue'
import MobileBetBottomModal from '../MobileBetBottomModal.vue'
import MobileTemaNavbar from './MobileTemaNavbar.vue'
import MobileTemaNumberPickers from './MobileTemaNumberPickers.vue'
import MobileTemaBetInput from './MobileTemaBetInput.vue'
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

const temaNavId = ref(TemaNavId.numbers)

const betBottomSheetOpen = ref(true)

const betBottomModalOpen = ref(false)

const focusedNumber = ref<number>()

const focusedSymbol = ref<string>()

const focusedValue = computed(() => {
  if (temaNavId.value === TemaNavId.numbers) {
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
  if (temaNavId.value !== TemaNavId.shuangmian) {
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

  if (temaNavId.value !== TemaNavId.shuangmian) {
    focusNumber(selfPlayStore.sortedSelectedNumbers[0])
  } else {
    focusSymbol(selfPlayStore.sortedSelectedSymbols[0])
  }
}

const clearBetBottomModal = () => {
  if (temaNavId.value !== TemaNavId.shuangmian) {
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
  if (temaNavId.value !== TemaNavId.shuangmian) {
    betStore.postBetsToWs({ isTest: true })
  } else if (temaNavId.value === TemaNavId.shuangmian) {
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
  if (temaNavId.value !== TemaNavId.shuangmian) {
    betStore.postBetsToWs()
  } else if (temaNavId.value === TemaNavId.shuangmian) {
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

watch(temaNavId, (newVal) => {
  if (newVal === TemaNavId.numbers) {
    selfPlayStore.clearSelectedSymbols()
  }
  if (newVal === TemaNavId.shuangmian) {
    selfPlayStore.clearSelectedNumbers()
  }
})
</script>

<template>
  <div class="pb-16">
    <MobileTemaNavbar v-model="temaNavId" />
    <MobileTemaNumberPickers v-show="temaNavId !== TemaNavId.shuangmian" />
    <MobileShuangmianPickers
      v-show="temaNavId === TemaNavId.shuangmian"
      :items="temaZhengmaShuangmianPickerItems"
    />
  </div>

  <MobileBetBottomSheet
    :open="
      betBottomSheetOpen &&
      (temaNavId !== TemaNavId.shuangmian
        ? !!selfPlayStore.selectedNumbersSet.size
        : !!selfPlayStore.selectedSymbolsSet.size)
    "
    :number-count="
      temaNavId !== TemaNavId.shuangmian
        ? selfPlayStore.selectedNumbersSet.size
        : selfPlayStore.selectedSymbolsSet.size
    "
    @confirm="openBetBottomModal()"
    @clear="
      temaNavId !== TemaNavId.shuangmian
        ? selfPlayStore.clearSelectedNumbers()
        : selfPlayStore.clearSelectedSymbols()
    "
  />

  <MobileBetBottomModal
    :open="betBottomModalOpen"
    :count="
      temaNavId !== TemaNavId.shuangmian
        ? selfPlayStore.selectedNumbersSet.size
        : selfPlayStore.selectedSymbolsSet.size
    "
    :amount="
      temaNavId !== TemaNavId.shuangmian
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
      {{ $t(`temaNav.${temaNavId}`) }}
    </template>

    <template #bet-input-list>
      <div class="grid grid-cols-2 gap-2.5 p-2.5">
        <template v-if="temaNavId !== TemaNavId.shuangmian">
          <MobileTemaBetInput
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
          temaNavId !== TemaNavId.shuangmian
            ? focusedNumber === undefined
            : focusedSymbol === undefined
        "
        @update="handleBetNumpadUpdate"
        @input-focus="temaNavId !== TemaNavId.shuangmian ? focusNumber() : focusSymbol()"
        @input-click="temaNavId !== TemaNavId.shuangmian ? focusNumber() : focusSymbol()"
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
      {{ $t(`temaNav.${temaNavId}`) }}
    </template>
  </MobileBetConfirmModal>

  <MobileBetErrorModal ref="betErrorModalRef" @close="closeBetErrorModal" />
</template>
