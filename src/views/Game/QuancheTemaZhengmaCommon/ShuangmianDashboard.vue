<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'

import { type SocketResponseData, type Order, type DetailPlayType, ErrorCode } from '@/types'
import {
  useBetStore,
  usePlayStore,
  useQuancheTemaZhengmaPlayStore,
  useSocketStore,
  useGameStore,
} from '@/stores'
import { useIsComponentActive, useFallbackToast } from '@/composables'
import BetActions from '@/components/BetActions'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { isShuangmianPlayType } from '@/utils/play'
import { quancheShuangmianPickerItems, temaZhengmaShuangmianPickerItems } from '@/utils/constants'

import ShuangmianNumberPicker from './ShuangmianNumberPicker.vue'
import DanmaBetConfirmModal from '../DanmaBetConfirmModal.vue'
import DanmaBetErrorModal from '../DanmaBetErrorModal.vue'

const toast = useToast()
const { t } = useI18n()
const { isComponentActive } = useIsComponentActive()
const { showErrorToast } = useFallbackToast()

const selfPlayStore = useQuancheTemaZhengmaPlayStore()
const betStore = useBetStore()
const playStore = usePlayStore()
const socketStore = useSocketStore()
const gameStore = useGameStore()

const shuangmianDisplaySettings = computed(() => {
  return gameStore.currentGameSubPlaySettingsMap.get('SHUANGMIAN')
})

const betConfirmModal = ref<InstanceType<typeof DanmaBetConfirmModal> | null>(null)
const betErrorModal = ref<InstanceType<typeof DanmaBetErrorModal> | null>(null)

const handleClearNumberPickers = () => {
  betStore.clearShuangmianBetsMap()
}

const handleTestConfirmBet = () => {
  betStore.postBetsToWs({ isTest: true, isShuangmian: true })
}

const handleConfirmBet = () => {
  betStore.postBetsToWs({ isShuangmian: true })
}

const handleCancelBet = () => {
  betConfirmModal.value?.close()
  betStore.updateConfirmBetLoading(false)
}

const bindEvents = () => {
  // WS: 03.99
  socketStore.on('RSP.POST.bet', (data: SocketResponseData<{ test: boolean; orders: Order[] }>) => {
    if (!isComponentActive.value) return

    const isRspFromShuangmian = data.msg.orders?.every((order) =>
      isShuangmianPlayType(order.play_id as DetailPlayType),
    )
    if (!isRspFromShuangmian) return

    if (data.msg.test) {
      if (data.err === ErrorCode.success) {
        betConfirmModal.value?.showModal()
      } else if (isErrorCodeWithinSeries(data.err, ErrorCode.bet)) {
        betErrorModal.value?.showModal()
      } else {
        showErrorToast({
          code: data.msg.code || data.err,
        })
      }
    } else {
      if (data.err === ErrorCode.success) {
        toast.success(t('shuangmianDashboard.betSuccess'))
        betConfirmModal.value?.close()
      } else {
        showErrorToast({
          code: data.msg.code || data.err,
        })
      }

      betStore.updateConfirmBetLoading(false)
    }
  })
}

const currentShuangmianPickerItems = computed(() => {
  switch (playStore.currentMainPlayId) {
    case 'QUANCHE':
      return quancheShuangmianPickerItems
    case 'TEMA':
    case 'ZHENGMA':
      return temaZhengmaShuangmianPickerItems
    default:
      return []
  }
})

onMounted(() => {
  bindEvents()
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
      :on-confirm="handleConfirmBet"
      :on-cancel="handleCancelBet"
    />

    <DanmaBetErrorModal ref="betErrorModal" />
  </div>
</template>
