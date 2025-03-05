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
import { useGameStore, useSocketStore } from '@/stores'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { useIsComponentActive } from '@/composables'
import { MobileBetNumpad } from '@/components/MobileBetNumpad'
import toastCloseIcon from '@/assets/images/toast-close-icon.svg'
import { temaZhengmaShuangmianPickerItems } from '@/utils/constants'

import MobileBetConfirmModal from '../MobileBetConfirmModal.vue'
import MobileBetErrorModal from '../MobileBetErrorModal.vue'
import MobileBetBottomSheet from '../MobileBetBottomSheet.vue'
import MobileBetBottomModal from '../MobileBetBottomModal.vue'
import MobileTemaNavbar from './MobileTemaNavbar.vue'
import MobileTemaNumberPickers from './MobileTemaNumberPickers.vue'
import MobileTemaBetInput from './MobileTemaBetInput.vue'
import MobileShuangmianBetInput from '../Shuangmian/MobileShuangmianBetInput.vue'
import MobileShuangmianPickers from '../Shuangmian/MobileShuangmianPickers.vue'

const { t } = useI18n()

const toast = useToast()

const socketStore = useSocketStore()

const gameStore = useGameStore()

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
    return gameStore.numberPickerBetsMap.get(focusedNumber.value)?.toString() || ''
  } else {
    if (focusedSymbol.value === undefined) return ''
    return (
      gameStore.shuangmianBetsMap.get(focusedSymbol.value as ShuangmianSymbol)?.toString() || ''
    )
  }
})

const focusNumber = (number?: number) => {
  focusedNumber.value = number
}

const focusSymbol = (symbol?: string) => {
  focusedSymbol.value = symbol
}

const handleBetNumpadUpdate = (value: string) => {
  if (temaNavId.value === TemaNavId.numbers) {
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
  } else {
    if (focusedSymbol.value !== undefined) {
      gameStore.updateShuangmianBet({
        symbol: focusedSymbol.value as ShuangmianSymbol,
        units: Number(value),
      })
    } else {
      gameStore.sortedSelectedSymbols.forEach((symbol) =>
        gameStore.updateShuangmianBet({
          symbol: symbol as ShuangmianSymbol,
          units: Number(value),
        }),
      )
    }
  }
}

const openBetBottomModal = () => {
  betBottomModalOpen.value = true

  if (temaNavId.value === TemaNavId.numbers) {
    focusNumber(gameStore.sortedSelectedNumbers[0])
  } else {
    focusSymbol(gameStore.sortedSelectedSymbols[0])
  }
}

const clearBetBottomModal = () => {
  if (temaNavId.value === TemaNavId.numbers) {
    gameStore.clearSelectedNumbers()
    focusNumber()
  } else {
    gameStore.clearSelectedSymbols()
    gameStore.clearShuangmianBets()
    focusSymbol()
  }

  betBottomModalOpen.value = false
  numpadRef.value?.clear()
}

const confirmBetBottomModal = () => {
  if (temaNavId.value === TemaNavId.numbers) {
    gameStore.postCurrentBetsToWs({ isTest: true })
  } else if (temaNavId.value === TemaNavId.shuangmian) {
    gameStore.postShuangmianBetsToWs({ isTest: true })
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
  if (temaNavId.value === TemaNavId.numbers) {
    gameStore.postCurrentBetsToWs()
  } else if (temaNavId.value === TemaNavId.shuangmian) {
    gameStore.postShuangmianBetsToWs()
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

watch(temaNavId, (newVal) => {
  if (newVal === TemaNavId.numbers) {
    gameStore.clearSelectedSymbols()
  }
  if (newVal === TemaNavId.shuangmian) {
    gameStore.clearSelectedNumbers()
  }
})
</script>

<template>
  <div class="pb-16">
    <MobileTemaNavbar v-model="temaNavId" />
    <MobileTemaNumberPickers v-show="temaNavId === TemaNavId.numbers" />
    <MobileShuangmianPickers
      v-show="temaNavId === TemaNavId.shuangmian"
      :items="temaZhengmaShuangmianPickerItems"
    />
  </div>

  <MobileBetBottomSheet
    :open="
      betBottomSheetOpen &&
      (temaNavId === TemaNavId.numbers
        ? !!gameStore.selectedNumbersSet.size
        : !!gameStore.selectedSymbolsSet.size)
    "
    :number-count="
      temaNavId === TemaNavId.numbers
        ? gameStore.selectedNumbersSet.size
        : gameStore.selectedSymbolsSet.size
    "
    @confirm="openBetBottomModal()"
    @clear="
      temaNavId === TemaNavId.numbers
        ? gameStore.clearSelectedNumbers()
        : gameStore.clearSelectedSymbols()
    "
  />

  <MobileBetBottomModal
    :open="betBottomModalOpen"
    :count="
      temaNavId === TemaNavId.numbers
        ? gameStore.selectedNumbersSet.size
        : gameStore.selectedSymbolsSet.size
    "
    :amount="
      temaNavId === TemaNavId.numbers
        ? gameStore.numberPickerTotalBetUnits
        : gameStore.symbolPickerTotalBetUnits
    "
    @clear="clearBetBottomModal()"
    @confirm="confirmBetBottomModal()"
    @update:open="toggleBetBottomModal($event)"
  >
    <template #subtitle>
      {{ $t(`play.${gameStore.currentPlayId}`) }}
      -
      {{ $t(`temaNav.${temaNavId}`) }}
    </template>

    <template #bet-input-list>
      <div class="grid grid-cols-2 gap-2.5 p-2.5">
        <template v-if="temaNavId === TemaNavId.numbers">
          <MobileTemaBetInput
            :number="number"
            :focused="focusedNumber === number"
            @input-focus="focusNumber(number)"
            @input-click="focusNumber(number)"
            v-for="number in gameStore.sortedSelectedNumbers"
            :key="number"
          />
        </template>
        <template v-else>
          <!-- TODO: Handle rate from WS span steps -->
          <MobileShuangmianBetInput
            :symbol="symbol"
            :focused="focusedSymbol === symbol"
            @input-focus="focusSymbol(symbol)"
            @input-click="focusSymbol(symbol)"
            v-for="symbol in gameStore.sortedSelectedSymbols"
            :key="symbol"
            :rate="'1.98'"
            :bet-units="gameStore.shuangmianBetsMap.get(symbol as ShuangmianSymbol) || 0"
          />
        </template>
      </div>
    </template>

    <template #bet-numpad>
      <MobileBetNumpad
        ref="numpadRef"
        :external-value="focusedValue"
        :focused="
          temaNavId === TemaNavId.numbers
            ? focusedNumber === undefined
            : focusedSymbol === undefined
        "
        @update="handleBetNumpadUpdate"
        @input-focus="temaNavId === TemaNavId.numbers ? focusNumber() : focusSymbol()"
        @input-click="temaNavId === TemaNavId.numbers ? focusNumber() : focusSymbol()"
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
      {{ $t(`temaNav.${temaNavId}`) }}
    </template>
  </MobileBetConfirmModal>

  <MobileBetErrorModal ref="betErrorModalRef" @close="closeBetErrorModal" />
</template>
