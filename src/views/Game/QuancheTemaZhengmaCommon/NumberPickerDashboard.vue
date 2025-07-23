<script setup lang="ts">
import { ref, onBeforeUnmount, onMounted, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'

import {
  useAuthStore,
  useGameStore,
  usePlayStore,
  useQuancheTemaZhengmaPlayStore,
  useBetStore,
} from '@/stores'
import { useBetUiEvents } from '@/composables'
import PlayTabs from '@/components/PlayTabs'
import BetActions from '@/components/BetActions'
import { isQuancheTemaZhengmaOrder } from '@/utils/play'
import { padLeadingZero } from '@/utils/numbers'

import ExpressPicker from '../ExpressPicker.vue'
import NumberPickers from './NumberPickers.vue'
import DanmaBetConfirmModal from '../DanmaBetConfirmModal.vue'
import DanmaBetErrorModal from '../DanmaBetErrorModal.vue'

const { t } = useI18n()

const authStore = useAuthStore()
const selfPlayStore = useQuancheTemaZhengmaPlayStore()
const playStore = usePlayStore()
const betStore = useBetStore()
const gameStore = useGameStore()
const { currentGameId, generalBallsCount } = storeToRefs(gameStore)

const tabIndex = ref(0)
const betConfirmModal = ref<InstanceType<typeof DanmaBetConfirmModal> | null>(null)
const betErrorModal = ref<InstanceType<typeof DanmaBetErrorModal> | null>(null)

const { bindBetUiEvents } = useBetUiEvents({
  betConfirmModal,
  betErrorModal,
  isOrderValid: (orders) => orders?.every(isQuancheTemaZhengmaOrder) ?? false,
})

const handleClearNumberPickers = () => {
  selfPlayStore.clearSelectedNumbers()
  betStore.clearDanmaBetsMap()
}

const handleTestBet = () => {
  betStore.postBetsToWs({
    isTest: true,
  })
}

const handleConfirmBet = () => {
  betStore.postBetsToWs()
}

const handleDismissBet = () => {
  betConfirmModal.value?.close()
  betStore.updateConfirmBetLoading(false)
}

const zhengmaTabs = computed(() => {
  return Array.from({ length: generalBallsCount.value }, (_, index) => ({
    id: index,
    title: t('numberPickerDashboard.nthBall', { number: index + 1 }),
    value: (index + 1).toString(),
  }))
})

const handleTabClick = (index: number) => {
  tabIndex.value = index
  selfPlayStore.updateZhengmaBallIndex(zhengmaTabs.value[index].value)
}

const handleAddUnits = (units: number) => {
  selfPlayStore.selectedNumbersSet.forEach((num) => {
    const isEnabled = selfPlayStore.playStepMap[padLeadingZero(num, 2)]?.enabled
    if (!isEnabled) return

    if (betStore.danmaBetsMap.has(num.toString())) {
      const prevUnits = betStore.danmaBetsMap.get(num.toString()) || 0
      betStore.updateDanmaBetsMap(num.toString(), prevUnits + units)
    } else {
      betStore.updateDanmaBetsMap(num.toString(), units)
    }
  })
}

const handleQuickSelect = (numbers: number[]) => {
  const enabledNumbers = numbers.filter(
    (num) => selfPlayStore.playStepMap[padLeadingZero(num, 2)]?.enabled,
  )

  if (selfPlayStore.isSameSelectedNumbers(enabledNumbers)) {
    selfPlayStore.clearSelectedNumbers()
  } else {
    selfPlayStore.clearSelectedNumbers()
    selfPlayStore.addSelectedNumbers(enabledNumbers)
  }
}

onMounted(() => {
  bindBetUiEvents()
})

onBeforeUnmount(() => {
  betStore.clearDanmaBetsMap()
})
</script>
<template>
  <div class="font-noto-sans-tc text-txt-base">
    <!-- Title bar -->
    <div class="flex items-center justify-start rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
      <span class="text-[14px] font-[700] leading-[23px] text-white">
        {{ $t(`games.${currentGameId}`) }}
      </span>
      <span class="mx-1 text-[14px] font-[700] text-white">-</span>
      <span class="text-[14px] font-[700] text-main-700">
        {{ $t(`play.${playStore.currentMainPlayId}`) }}
      </span>

      <template v-if="!authStore.isOddsMode">
        <button
          class="btn btn-ghost ml-auto mr-2 h-fit min-h-fit rounded-[100px] border border-main-400 px-[12px] py-[4px] text-[13px] font-[700] text-white hover:border-main-400"
        >
          {{ $t('numberPickerDashboard.regularBet') }}
        </button>
        <button
          class="btn btn-ghost h-fit min-h-fit rounded-[100px] px-[12px] py-[4px] text-[13px] font-[700] text-white"
        >
          {{ $t('numberPickerDashboard.expressBet') }}
        </button>
      </template>
    </div>

    <div class="flex">
      <!-- 快選區 -->
      <ExpressPicker @add-units="handleAddUnits" @quick-select="handleQuickSelect" />

      <!-- 選號區 -->
      <div class="flex flex-col">
        <!-- 正碼 tabs -->
        <PlayTabs
          v-if="playStore.currentMainPlayId === 'ZHENGMA'"
          :activeTabIndex="tabIndex"
          :tabList="zhengmaTabs"
          @handleTabClick="handleTabClick"
        />
        <div class="flex-1 bg-white">
          <!-- 選號器組件 -->
          <NumberPickers />
        </div>

        <!-- Buttons -->
        <div class="flex justify-end rounded-br-[20px] bg-bw-100 px-[15px] py-[8px]">
          <BetActions @clearAll="handleClearNumberPickers" @placeBet="handleTestBet" />
        </div>
      </div>
    </div>

    <DanmaBetConfirmModal
      ref="betConfirmModal"
      :show-confirm-loading="betStore.isConfirmBetLoading"
      @confirm="handleConfirmBet"
      @dismiss="handleDismissBet"
    />

    <DanmaBetErrorModal ref="betErrorModal" />
  </div>
</template>
