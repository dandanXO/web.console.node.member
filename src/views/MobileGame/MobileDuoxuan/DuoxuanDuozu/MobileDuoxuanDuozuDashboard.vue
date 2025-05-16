<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import BigNumber from 'bignumber.js'
import { useToast } from 'vue-toastification'
import { computed, h, onMounted, ref, watch } from 'vue'

import {
  ErrorCode,
  type DuoxuanBetRspData,
  type DuoxuanBetReqMsg,
  type DuoxuanBuzhongPlayType,
} from '@/types'
import {
  useBetStore,
  useDuoxuanPlayStore,
  useGameStore,
  usePlayStore,
  useSocketStore,
} from '@/stores'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { DUOXUAN_DUOZU_NUMS } from '@/utils/constants'
import { useIsComponentActive, useFallbackToast } from '@/composables'
import { MobileBetNumpad } from '@/components/MobileBetNumpad'
import toastCloseIcon from '@/assets/images/toast-close-icon.svg'
import MobileBetBottomSheet from '../../MobileBetBottomSheet.vue'
import MobileBetBottomModal from '../../MobileBetBottomModal.vue'
import MobileDuoxuanNumberPickers from '../MobileDuoxuanNumberPickers.vue'
import MobileDuoxuanPillarPickerList from '../MobileDuoxuanPillarPickerList.vue'
import MobileDuoxuanDuozuBetInputs from './MobileDuoxuanDuozuBetInputs.vue'
import MobileDuoxuanDuozuBetResultModal from './MobileDuoxuanDuozuBetResultModal.vue'

const { t } = useI18n()
const { isComponentActive } = useIsComponentActive()
const toast = useToast()
const { showErrorToast } = useFallbackToast()

const socketStore = useSocketStore()
const selfPlayStore = useDuoxuanPlayStore()
const playStore = usePlayStore()
const gameStore = useGameStore()
const betStore = useBetStore()

const numpadRef = ref<InstanceType<typeof MobileBetNumpad>>()

const betResultModalRef = ref<InstanceType<typeof MobileDuoxuanDuozuBetResultModal>>()

const betBottomSheetOpen = ref(true)

const betBottomModalOpen = ref(false)

const focusedBetType = ref<DuoxuanBuzhongPlayType>(selfPlayStore.currentDuoxuanId)

const betReqMsg = ref<DuoxuanBetReqMsg>()

const showConfirmLoading = ref(false)

const displayPillarList = ref<boolean>(false)

const focusedValue = computed(() => {
  return betStore.duoxuanBetsMap.get(selfPlayStore.currentDuoxuanId)?.toString() || ''
})

const amount = computed(() => {
  const pengCount = selfPlayStore.duoxuanBetCount
  const amount = betStore.duoxuanBetsMap.get(selfPlayStore.currentDuoxuanId) ?? 0
  return new BigNumber(amount).times(pengCount).toString()
})

const totalPickedNumbers = computed(() => {
  return selfPlayStore.duozuSelectedSets.reduce((acc, curr) => acc.concat(curr), []).length
})

const focusBetType = () => {
  focusedBetType.value = selfPlayStore.currentDuoxuanId
}

const handleBetNumpadUpdate = (value: string) => {
  betStore.updateDuoxuanBetsMap({
    play: selfPlayStore.currentDuoxuanId,
    amount: Number(value),
  })
}

const openBetBottomModal = () => {
  betBottomModalOpen.value = true
  if (!selfPlayStore.duoxuanBetCount) return
  focusBetType()
}

const clearBetBottomModal = () => {
  betStore.duoxuanBetsMap.clear()
  numpadRef.value?.clear()
  focusBetType()
}

const confirmBetBottomModal = () => {
  // TODO remove any
  betReqMsg.value = betStore.postBetsToWs({ isTest: true }) as any
  if (!betReqMsg.value?.data.orders.length) return
  betBottomModalOpen.value = false
  betResultModalRef.value?.showModal()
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

const confirmBetResultModal = () => {
  showConfirmLoading.value = true
  betStore.postBetsToWs()
}

const cancelBetResultModal = () => {
  betBottomModalOpen.value = true
  betBottomSheetOpen.value = true
  betResultModalRef.value?.close()
  showConfirmLoading.value = false
}

const bindEvents = () => {
  socketStore.on('RSP.POST.bet', (data: DuoxuanBetRspData) => {
    if (!isComponentActive.value) return

    if (data.msg.test) {
      // 測試單
      const isSuccess = data.err === ErrorCode.success
      const isBetError = isErrorCodeWithinSeries(data.err, ErrorCode.bet)
      if (isSuccess || isBetError) {
        betResultModalRef.value?.addRspData(data)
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
        cancelBetResultModal()
        toggleBetBottomModal(false)
        gameStore.resetNumberPickers({ isMobile: true })
      } else {
        showErrorToast({
          code: data.msg.code || data.err,
          options: {
            closeButton: h('img', { src: toastCloseIcon }),
          },
        })
      }
      showConfirmLoading.value = false
    }
  })
}

const handleOpenPillarList = () => {
  /* 如果是顯示組碼列表, 則打開下注Modal */
  if (displayPillarList.value) {
    openBetBottomModal()
    return
  }

  if (
    selfPlayStore.getCurrentDuozuNumberSet().length !==
    DUOXUAN_DUOZU_NUMS[selfPlayStore.currentDuoxuanId]
  ) {
    return
  }
  displayPillarList.value = true
  selfPlayStore.currentDuozuNumberSetIndex += 1
  selfPlayStore.duozuSelectedSets.push([])
}

watch(
  () => playStore.currentDetailPlayId,
  () => {
    if (selfPlayStore.isDuoxuanDuozu) {
      displayPillarList.value = true
    }
  },
  { immediate: true },
)

const onPillarPicked = () => {
  displayPillarList.value = false
}

onMounted(() => {
  bindEvents()
  gameStore.resetNumberPickers({ isMobile: true })
})
</script>

<template>
  <div class="pb-24">
    <MobileDuoxuanNumberPickers v-if="!displayPillarList" />
    <MobileDuoxuanPillarPickerList v-else @pillar-picked="onPillarPicked" />
  </div>

  <MobileBetBottomSheet
    :open="betBottomSheetOpen"
    :number-count="totalPickedNumbers"
    @confirm="handleOpenPillarList()"
    @clear="gameStore.resetNumberPickers()"
  />

  <MobileBetBottomModal
    :amount="amount"
    :open="betBottomModalOpen"
    :count="selfPlayStore.displayingDuozuSets.length"
    @clear="clearBetBottomModal()"
    @confirm="confirmBetBottomModal()"
    @update:open="toggleBetBottomModal($event)"
  >
    <template #subtitle>
      {{ $t(`play.${playStore.currentMainPlayId}`) }}
      -
      {{ $t(`duoxuanPlay.${selfPlayStore.currentDuoxuanId}`) }}
    </template>

    <template #bet-input-list>
      <MobileDuoxuanDuozuBetInputs />
    </template>

    <template #bet-numpad>
      <MobileBetNumpad
        ref="numpadRef"
        :external-value="focusedValue"
        :focused="focusedBetType === selfPlayStore.currentDuoxuanId"
        @update="handleBetNumpadUpdate"
        @input-focus="focusBetType()"
        @input-click="focusBetType()"
      />
    </template>
  </MobileBetBottomModal>

  <MobileDuoxuanDuozuBetResultModal
    ref="betResultModalRef"
    :bet-req-msg="betReqMsg"
    :show-confirm-loading="showConfirmLoading"
    @confirm="confirmBetResultModal"
    @cancel="cancelBetResultModal"
  >
    <template #title>
      {{ gameStore.currentGameSetting?.name }}
      <span class="mx-1 font-bold text-wave-blue">{{
        gameStore.currentGameSetting?.span?.code
      }}</span>
      {{ $t('gameNav.span') }}
    </template>

    <template #subtitle>
      {{ $t(`play.${playStore.currentMainPlayId}`) }}
      -
      {{ $t(`duoxuanPlay.${selfPlayStore.currentDuoxuanId}`) }}
    </template>
  </MobileDuoxuanDuozuBetResultModal>
</template>
