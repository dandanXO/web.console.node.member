<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'

import { QiuseNavId, QiuseColors, QiusePickType, type QiuseTypes } from '@/types'
import { useBetStore, useGameStore, usePlayStore, useQiusePlayStore } from '@/stores'
import { getQiuseFullBetType } from '@/utils/play'
import { useMobileBetUiEvents } from '@/composables'
import { MobileBetNumpad } from '@/components/MobileBetNumpad'
import MobileQiuseNavbar from './MobileQiuseNavbar.vue'
import MobileQiusePickers from './MobileQiusePickers.vue'
import MobileQiuseBetInput from './MobileQiuseBetInput.vue'
import MobileQiuseBallPickerModal from './MobileQiuseBallPickerModal.vue'
import MobileQiuseBetBottomSheet from './MobileQiuseBetBottomSheet.vue'
import MobileBetBottomModal from './MobileQiuseBetBottomModal.vue'
import MobileBetConfirmModal from './MobileQiuseBetConfirmModal.vue'
import MobileBetErrorModal from './MobileQiuseBetErrorModal.vue'

const gameStore = useGameStore()
const selfPlayStore = useQiusePlayStore()
const playStore = usePlayStore()
const betStore = useBetStore()
const { specialBallsCount } = storeToRefs(gameStore)

const numpadRef = ref<InstanceType<typeof MobileBetNumpad>>()

const betConfirmModalRef = ref<InstanceType<typeof MobileBetConfirmModal>>()

const betErrorModalRef = ref<InstanceType<typeof MobileBetErrorModal>>()

const qiuseNavId = ref(QiuseNavId.red)

const betBottomSheetOpen = ref(true)

const betBottomModalOpen = ref(false)

const ballPickerModalOpen = ref(false)

const focusedQiuseBetType = ref<string>()

const currentColor = computed(() => {
  if (!qiuseNavId.value) return QiuseColors.red
  return QiuseColors[qiuseNavId.value as keyof typeof QiuseColors]
})

const currentPickType = computed(() => {
  const ballIndex = selfPlayStore.ballIndex
  // Check if current ball index is a special ball
  return ballIndex < specialBallsCount.value ? QiusePickType.special : QiusePickType.general
})

const focusedValue = computed(() => {
  if (focusedQiuseBetType.value === undefined) return ''
  return betStore.danmaBetsMap.get(focusedQiuseBetType.value)?.toString() || ''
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

const { bindMobileBetUiEvents } = useMobileBetUiEvents({
  onTestBetSuccess: () => {
    showBetConfirmModal()
  },
  onTestBetError: () => {
    showBetErrorModal()
  },
  onPostBetSuccess: () => {
    toggleBetBottomModal(false)
    closeConfirmModal()
  },
})

onMounted(() => {
  bindMobileBetUiEvents()
})
</script>

<template>
  <MobileQiuseNavbar v-model="qiuseNavId" @open-ball-picker-modal="ballPickerModalOpen = true" />

  <MobileQiusePickers
    :color="currentColor"
    :tab-index="selfPlayStore.ballIndex"
    :pick-type="currentPickType"
  />

  <MobileQiuseBetBottomSheet
    :open="betBottomSheetOpen && !!selfPlayStore.sortedSelectedSymbols.length"
    @confirm="openBetBottomModal()"
  />

  <MobileQiuseBallPickerModal v-model:open="ballPickerModalOpen" />

  <MobileBetBottomModal
    :count="selfPlayStore.selectedSymbolsSet.size"
    :open="betBottomModalOpen"
    @clear="clearBetBottomModal()"
    @confirm="confirmBetBottomModal()"
    @update:open="toggleBetBottomModal($event)"
  >
    <template #subtitle>
      {{ $t(`play.${playStore.currentMainPlayId}`) }}
      -
      {{
        currentPickType === QiusePickType.special
          ? $t('qiuse.tema')
          : $t('qiuse.nthBall', { number: selfPlayStore.ballIndex - specialBallsCount + 1 })
      }}
    </template>

    <template #bet-input-list>
      <div class="p-2.5">
        <MobileQiuseBetInput
          v-for="fullBetType in selfPlayStore.sortedSelectedSymbols"
          :key="fullBetType"
          :fullBetType="fullBetType"
          :focused="focusedQiuseBetType === fullBetType"
          :color="parseBetType(fullBetType).color"
          :betType="parseBetType(fullBetType).betType"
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
        currentPickType === QiusePickType.special
          ? $t('qiuse.tema')
          : $t('qiuse.nthBall', { number: selfPlayStore.ballIndex - specialBallsCount + 1 })
      }}
    </template>
  </MobileBetConfirmModal>

  <MobileBetErrorModal ref="betErrorModalRef" @close="closeBetErrorModal" />
</template>
