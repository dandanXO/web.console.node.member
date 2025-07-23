<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'

import { type DetailPlayType } from '@/types'
import { useBetStore, usePlayStore, useQuancheTemaZhengmaPlayStore, useGameStore } from '@/stores'
import { useBetUiEvents } from '@/composables'
import BetActions from '@/components/BetActions'
import { isShuangmianPlayType } from '@/utils/play'
import {
  quancheShuangmianPickerItems49,
  quancheShuangmianPickerItems39,
  temaZhengmaShuangmianPickerItems49,
  temaZhengmaShuangmianPickerItems39,
} from '@/utils/constants'

import ShuangmianNumberPicker from './ShuangmianNumberPicker.vue'
import DanmaBetConfirmModal from '../DanmaBetConfirmModal.vue'
import DanmaBetErrorModal from '../DanmaBetErrorModal.vue'

const selfPlayStore = useQuancheTemaZhengmaPlayStore()
const betStore = useBetStore()
const playStore = usePlayStore()
const gameStore = useGameStore()

const shuangmianDisplaySettings = computed(() => {
  return gameStore.currentGameSubPlaySettingsMap.get('SHUANGMIAN')
})

const betConfirmModal = ref<InstanceType<typeof DanmaBetConfirmModal> | null>(null)
const betErrorModal = ref<InstanceType<typeof DanmaBetErrorModal> | null>(null)

const { bindBetUiEvents } = useBetUiEvents({
  betConfirmModal,
  betErrorModal,
  isOrderValid: (orders) =>
    orders?.every((order) => isShuangmianPlayType(order.play_id as DetailPlayType)) ?? false,
})

const handleClearNumberPickers = () => {
  betStore.clearShuangmianBetsMap()
}

const handleTestConfirmBet = () => {
  betStore.postBetsToWs({ isTest: true, isShuangmian: true })
}

const handleConfirmBet = () => {
  betStore.postBetsToWs({ isShuangmian: true })
}

const handleDismissBet = () => {
  betConfirmModal.value?.close()
  betStore.updateConfirmBetLoading(false)
}

const currentShuangmianPickerItems = computed(() => {
  switch (playStore.currentMainPlayId) {
    case 'QUANCHE':
      return gameStore.isCurrentGameWith39NumbersCount
        ? quancheShuangmianPickerItems39
        : quancheShuangmianPickerItems49
    case 'TEMA':
    case 'ZHENGMA':
      return gameStore.isCurrentGameWith39NumbersCount
        ? temaZhengmaShuangmianPickerItems39
        : temaZhengmaShuangmianPickerItems49
    default:
      return []
  }
})

onMounted(() => {
  bindBetUiEvents()
})

onBeforeUnmount(() => {
  betStore.clearShuangmianBetsMap()
})
</script>
<template>
  <div
    v-if="shuangmianDisplaySettings?.enabled"
    class="flex min-w-[200px] flex-col font-noto-sans-tc text-txt-base"
  >
    <!-- Title bar -->
    <div class="flex items-center rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
      <div class="text-[14px] font-[700] leading-[23px] text-white">
        <template v-if="playStore.currentMainPlayId === 'QUANCHE'">
          {{ $t('shuangmianDashboard.quancheTitle') }}
        </template>
        <template v-if="playStore.currentMainPlayId === 'TEMA'">
          {{ $t('shuangmianDashboard.temaTitle') }}
        </template>
        <template v-if="playStore.currentMainPlayId === 'ZHENGMA'">
          {{
            $t('shuangmianDashboard.number') +
            selfPlayStore.zhengmaBallIndex +
            $t('shuangmianDashboard.zhengmaTitle')
          }}
        </template>
      </div>
    </div>

    <!-- 雙面 Inputs -->
    <div class="flex flex-1 flex-col bg-white py-[10px]">
      <template v-for="item in currentShuangmianPickerItems" :key="item.symbol">
        <ShuangmianNumberPicker
          v-if="shuangmianDisplaySettings?.set.get(item.symbol)"
          :title-color="`wave-${item.color}`"
          :title-text="$t(`shuangmianDashboard.${item.label}`)"
          :symbol="item.symbol"
          :is-zhengma="playStore.currentMainPlayId === 'ZHENGMA'"
        />
      </template>
    </div>

    <!-- Buttons -->
    <div
      class="flex items-center justify-center gap-[5px] rounded-b-[20px] bg-bw-100 px-[10px] py-[8px]"
    >
      <BetActions @clearAll="handleClearNumberPickers" @placeBet="handleTestConfirmBet" />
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
