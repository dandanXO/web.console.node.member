<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import BigNumber from 'bignumber.js'
import { useToast } from 'vue-toastification'
import { computed, onMounted, ref, watch } from 'vue'

import { type DuoxuanBetReqMsg, type DuoxuanBuzhongPlayType } from '@/types'
import { useBetStore, useDuoxuanPlayStore, useGameStore, usePlayStore } from '@/stores'
import { DUOXUAN_DUOZU_NUMS } from '@/utils/constants'
import { useMobileBetUiEvents } from '@/composables'
import { MobileBetNumpad } from '@/components/MobileBetNumpad'
import MobileBetBottomSheet from '../../MobileBetBottomSheet.vue'
import MobileBetBottomModal from '../../MobileBetBottomModal.vue'
import MobileDuoxuanNumberPickers from '../MobileDuoxuanNumberPickers.vue'
import MobileDuoxuanPillarPickerList from '../MobileDuoxuanPillarPickerList.vue'
import MobileDuoxuanDuozuBetInputs from './MobileDuoxuanDuozuBetInputs.vue'
import MobileDuoxuanDuozuBetResultModal from './MobileDuoxuanDuozuBetResultModal.vue'

const { t } = useI18n()
const toast = useToast()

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

const confirmBetResultModal = () => {
  showConfirmLoading.value = true
  betStore.postBetsToWs()
}

const cancelBetResultModal = () => {
  betBottomModalOpen.value = true
  betResultModalRef.value?.close()
  showConfirmLoading.value = false
}

const { bindMobileBetUiEvents } = useMobileBetUiEvents({
  betResultModal: betResultModalRef,
  onPostBetSuccess: () => {
    cancelBetResultModal()
    toggleBetBottomModal(false)
    selfPlayStore.resetNumberPickers()
    showConfirmLoading.value = false
  },
})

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
  bindMobileBetUiEvents()
  selfPlayStore.resetNumberPickers()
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
    @clear="selfPlayStore.resetNumberPickers()"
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
