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
import { padLeadingZero } from '@/utils/numbers'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { useIsComponentActive, useFallbackToast } from '@/composables'
import { MobileBetNumpad } from '@/components/MobileBetNumpad'
import toastCloseIcon from '@/assets/images/toast-close-icon.svg'
import MobileBetBottomSheet from '../../MobileBetBottomSheet.vue'
import MobileBetBottomModal from '../../MobileBetBottomModal.vue'
import MobileDuoxuanBetResultModal from '../MobileDuoxuanBetResultModal.vue'
import MobileDuoxuanBetInput from '../MobileDuoxuanBetInput.vue'
import MobileDuoxuanNumberPickers from '../MobileDuoxuanNumberPickers.vue'
import MobileDuoxuanPillarPickerList from '../MobileDuoxuanPillarPickerList.vue'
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

const betResultModalRef = ref<InstanceType<typeof MobileDuoxuanBetResultModal>>()

const betBottomSheetOpen = ref(true)

const betBottomModalOpen = ref(false)

const focusedBetType = ref<DuoxuanBuzhongPlayType>()

const betReqMsg = ref<DuoxuanBetReqMsg>()

const showConfirmLoading = ref(false)

const currentPillarIndex = ref<number | null>(null)

const displayPillarList = ref<boolean>(false)

const activeBetTypes = computed<DuoxuanBuzhongPlayType[]>(() => [selfPlayStore.currentDuoxuanId])

const focusedValue = computed(() => {
  if (focusedBetType.value === undefined) return ''
  return betStore.duoxuanBetsMap.get(focusedBetType.value)?.toString() || ''
})

const amount = computed(() => {
  const pengCount = selfPlayStore.duoxuanBetCount
  const amount = betStore.duoxuanBetsMap.get(selfPlayStore.currentDuoxuanId) ?? 0
  return new BigNumber(amount).times(pengCount).toString()
})

const focusBetType = (betType?: DuoxuanBuzhongPlayType) => {
  focusedBetType.value = betType
}

const handleBetNumpadUpdate = (value: string) => {
  if (focusedBetType.value !== undefined) {
    betStore.updateDuoxuanBetsMap({
      play: focusedBetType.value,
      amount: Number(value),
    })
  } else {
    const isDisabled = !selfPlayStore.duoxuanBetCount
    if (isDisabled) return

    activeBetTypes.value.forEach((betType) =>
      betStore.updateDuoxuanBetsMap({
        play: betType,
        amount: Number(value),
      }),
    )
  }
}

const openBetBottomModal = () => {
  betBottomModalOpen.value = true
  if (!selfPlayStore.duoxuanBetCount) return
  focusBetType(activeBetTypes.value[0])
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
  displayPillarList.value = true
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

watch(
  () => currentPillarIndex.value,
  () => {
    displayPillarList.value = false
  },
)

onMounted(() => {
  bindEvents()
  gameStore.resetNumberPickers({ isMobile: true })
})
</script>

<template>
  <div class="pb-24">
    <MobileDuoxuanNumberPickers v-if="!displayPillarList" />
    <MobileDuoxuanPillarPickerList v-else v-model:current-pillar-index="currentPillarIndex" />
  </div>

  <MobileBetBottomSheet
    :open="betBottomSheetOpen && !!selfPlayStore.getCurrentDuozuNumberSet().length"
    :number-count="selfPlayStore.getCurrentDuozuNumberSet().length"
    @confirm="handleOpenPillarList()"
    @clear="gameStore.resetNumberPickers()"
  />

  <MobileBetBottomModal
    :amount="amount"
    :open="betBottomModalOpen"
    :count="activeBetTypes.length"
    @clear="clearBetBottomModal()"
    @confirm="confirmBetBottomModal()"
    @update:open="toggleBetBottomModal($event)"
  >
    <template #subtitle>
      {{ $t(`play.${playStore.currentMainPlayId}`) }}
      -
      {{ $t(`duoxuanPlay.${selfPlayStore.currentDuoxuanId}`) }}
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
        <MobileDuoxuanBetInput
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

  <MobileDuoxuanBetResultModal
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
  </MobileDuoxuanBetResultModal>
</template>
