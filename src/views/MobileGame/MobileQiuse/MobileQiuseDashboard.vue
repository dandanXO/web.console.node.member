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
  type QiuseTypes,
} from '@/types'
import {
  useBetStore,
  useGameStore,
  usePlayStore,
  useQiusePlayStore,
  useSocketStore,
} from '@/stores'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { getQiuseFullBetType } from '@/utils/play'
import { useIsComponentActive, useFallbackToast } from '@/composables'
import { MobileBetNumpad } from '@/components/MobileBetNumpad'
import toastCloseIcon from '@/assets/images/toast-close-icon.svg'
import MobileQiuseNavbar from './MobileQiuseNavbar.vue'
import MobileQiusePickers from './MobileQiusePickers.vue'
import MobileQiuseBetInput from './MobileQiuseBetInput.vue'
import MobileQiuseBallPickerModal from './MobileQiuseBallPickerModal.vue'
import MobileQiuseBetBottomSheet from './MobileQiuseBetBottomSheet.vue'
import MobileBetBottomModal from './MobileQiuseBetBottomModal.vue'
import MobileBetConfirmModal from './MobileQiuseBetConfirmModal.vue'
import MobileBetErrorModal from './MobileQiuseBetErrorModal.vue'

const { t } = useI18n()
const { showErrorToast } = useFallbackToast()
const toast = useToast()

const socketStore = useSocketStore()

const gameStore = useGameStore()
const selfPlayStore = useQiusePlayStore()
const playStore = usePlayStore()
const betStore = useBetStore()

const { isComponentActive } = useIsComponentActive()

const numpadRef = ref<InstanceType<typeof MobileBetNumpad>>()

const betConfirmModalRef = ref<InstanceType<typeof MobileBetConfirmModal>>()

const betErrorModalRef = ref<InstanceType<typeof MobileBetErrorModal>>()

const qiuseNavId = ref(QiuseNavId.red)

const betBottomSheetOpen = ref(true)

const betBottomModalOpen = ref(false)

const ballPickerModalOpen = ref(false)

const selectedBall = ref('tema')

const focusedQiuseBetType = ref<string>()

const currentColor = computed(() => {
  if (!qiuseNavId.value) return QiuseColors.red
  return QiuseColors[qiuseNavId.value as keyof typeof QiuseColors]
})

const focusedValue = computed(() => {
  if (focusedQiuseBetType.value === undefined) return ''
  return betStore.danmaBetsMap.get(focusedQiuseBetType.value)?.toString() || ''
})

const selectedPickType = computed(() => {
  if (selectedBall.value === 'tema') return QiusePickType.special
  return QiusePickType.general
})

const tabIndex = computed(() => {
  if (selectedBall.value === 'tema') return 0
  return Number(selectedBall.value)
})

const focusQiuse = (type?: string) => {
  focusedQiuseBetType.value = type
}

const handleBetNumpadUpdate = (value: string) => {
  if (focusedQiuseBetType.value !== undefined) {
    const [color, betType] = focusedQiuseBetType.value.split('-')
    betStore.updateDanmaBetsMap(
      getQiuseFullBetType({
        color: color as QiuseColors,
        type: betType as QiuseTypes,
      }),
      Number(value),
    )
  } else {
    selfPlayStore.sortedSelectedSymbols.forEach((symbol) =>
      betStore.updateDanmaBetsMap(
        getQiuseFullBetType({
          color: symbol.split('-')[0] as QiuseColors,
          type: symbol.split('-')[1] as QiuseTypes,
        }),
        Number(value),
      ),
    )
  }
}

const openBetBottomModal = () => {
  betBottomModalOpen.value = true
  const firstBetType = selfPlayStore.sortedSelectedSymbols[0]
  focusQiuse(firstBetType)
}

const clearBetBottomModal = () => {
  betStore.clearDanmaBetsMap()
  numpadRef.value?.clear()
  focusQiuse()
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

const parseBetType = (type: string) => {
  const [color, betType] = type.split('-')
  return { color: color as QiuseColors, betType: betType as QiuseTypes }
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
</script>

<template>
  <MobileQiuseNavbar
    v-model="qiuseNavId"
    :selected-ball="selectedBall"
    @open-ball-picker-modal="ballPickerModalOpen = true"
  />

  <MobileQiusePickers :color="currentColor" :tab-index="tabIndex" :pick-type="selectedPickType" />

  <MobileQiuseBetBottomSheet
    :open="betBottomSheetOpen && !!selfPlayStore.sortedSelectedSymbols.length"
    @confirm="openBetBottomModal()"
  />

  <MobileQiuseBallPickerModal
    v-model:selectedBall="selectedBall"
    v-model:open="ballPickerModalOpen"
  />

  <MobileBetBottomModal
    :open="betBottomModalOpen"
    @clear="clearBetBottomModal()"
    @confirm="confirmBetBottomModal()"
    @update:open="toggleBetBottomModal($event)"
  >
    <template #subtitle>
      {{ $t(`play.${playStore.currentMainPlayId}`) }}
      -
      {{
        selectedBall === 'tema' ? $t('qiuse.tema') : $t('qiuse.nthBall', { number: selectedBall })
      }}
    </template>

    <template #bet-input-list>
      <div class="grid grid-cols-2 gap-2.5 p-2.5">
        <MobileQiuseBetInput
          v-for="fullBetType in selfPlayStore.sortedSelectedSymbols"
          :key="fullBetType"
          :fullBetType="fullBetType"
          :focused="focusedQiuseBetType === fullBetType"
          :color="parseBetType(fullBetType).color"
          :betType="parseBetType(fullBetType).betType"
          :selectedBall="selectedBall"
          @input-focus="focusQiuse(fullBetType)"
          @input-click="focusQiuse(fullBetType)"
        />
      </div>
    </template>

    <template #bet-numpad>
      <MobileBetNumpad
        ref="numpadRef"
        :external-value="focusedValue"
        :focused="focusedQiuseBetType === undefined"
        @update="handleBetNumpadUpdate"
        @input-focus="focusQiuse()"
        @input-click="focusQiuse()"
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
      {{
        selectedBall === 'tema' ? $t('qiuse.tema') : $t('qiuse.nthBall', { number: selectedBall })
      }}
    </template>
  </MobileBetConfirmModal>

  <MobileBetErrorModal ref="betErrorModalRef" @close="closeBetErrorModal" />
</template>
