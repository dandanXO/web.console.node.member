<script setup lang="ts">
import { ref, watch, onBeforeUnmount, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useToast } from 'vue-toastification'
import { useI18n } from 'vue-i18n'

import { type SocketResponseData, type Order, ErrorCode } from '@/types'
import {
  useAuthStore,
  useGameStore,
  usePlayStore,
  useQuancheTemaZhengmaPlayStore,
  useSocketStore,
} from '@/stores'
import { useIsComponentActive } from '@/composables'
import NumberPickerTabs from '@/components/NumberPickerTabs'
import BetActions from '@/components/BetActions'
import { ZHENGMA_BALLS_COUNT } from '@/utils/constants'
import { isQuancheTemaZhengmaOrder } from '@/utils/play'
import { isErrorCodeWithinSeries } from '@/utils/error'

import ExpressPicker from './ExpressPicker.vue'
import NumberPickers from './NumberPickers.vue'
import BetConfirmModal from './BetConfirmModal.vue'
import BetErrorModal from './BetErrorModal.vue'

const toast = useToast()
const { t } = useI18n()
const socketStore = useSocketStore()
const authStore = useAuthStore()
const selfPlayStore = useQuancheTemaZhengmaPlayStore()
const gameStore = useGameStore()
const playStore = usePlayStore()
const { currentGameId } = storeToRefs(gameStore)
const { isComponentActive } = useIsComponentActive()

const tabIndex = ref(0)
const showConfirmLoading = ref(false)
const betConfirmModal = ref<InstanceType<typeof BetConfirmModal> | null>(null)
const betErrorModal = ref<InstanceType<typeof BetErrorModal> | null>(null)

const handleClearNumberPickers = () => {
  gameStore.resetNumberPickers()
}

const handleTestConfirmBet = () => {
  gameStore.postQuancheTemaZhengmaBetsToWs({ isTest: true })
}

const handleConfirmBet = () => {
  showConfirmLoading.value = true
  gameStore.postQuancheTemaZhengmaBetsToWs()
}

const handleCancelBet = () => {
  betConfirmModal.value?.close()
  showConfirmLoading.value = false
}

const zhengmaTabs = Array.from({ length: ZHENGMA_BALLS_COUNT }, (_, index) => ({
  id: index,
  title: t('numberPickerDashboard.nthBall', { number: index + 1 }),
  value: (index + 1).toString(),
}))

watch(tabIndex, (newTabIndex) => {
  selfPlayStore.updateZhengmaBallIndex(zhengmaTabs[newTabIndex].value)
})

const bindEvents = () => {
  // WS: 03.99
  socketStore.on('RSP.POST.bet', (data: SocketResponseData<{ test: boolean; orders: Order[] }>) => {
    if (!isComponentActive.value) return

    const isRspFromQuancheTemaZhengma = data.msg.orders.every(isQuancheTemaZhengmaOrder)
    if (!isRspFromQuancheTemaZhengma) return

    if (data.msg.test) {
      if (data.err === ErrorCode.success) {
        betConfirmModal.value?.showModal()
      } else if (isErrorCodeWithinSeries(data.err, ErrorCode.bet)) {
        betErrorModal.value?.showModal()
      } else {
        toast.error(t('numberPickerDashboard.betFailed'))
      }
    } else {
      if (data.err === ErrorCode.success) {
        toast.success(t('numberPickerDashboard.betSuccess'))
        betConfirmModal.value?.close()
      } else {
        toast.error(t('numberPickerDashboard.betFailed'))
      }
      showConfirmLoading.value = false
    }
  })
}

onMounted(() => {
  bindEvents()
})

onBeforeUnmount(() => {
  gameStore.resetNumberPickers()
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
      <span class="text-[14px] font-[700] text-main-700"
        >{{ $t(`play.${playStore.currentPlayId}`) }}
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
      <ExpressPicker />

      <!-- 選號區 -->
      <div class="flex flex-col">
        <!-- 正碼 tabs -->

        <NumberPickerTabs
          v-if="playStore.currentPlayId === 'ZHENGMA'"
          v-model="tabIndex"
          :tabList="zhengmaTabs"
        />
        <div class="flex-1 bg-white">
          <!-- 選號器組件 -->
          <NumberPickers />
        </div>

        <!-- Buttons -->
        <div class="flex justify-end rounded-br-[20px] bg-bw-100 px-[15px] py-[8px]">
          <BetActions @clearAll="handleClearNumberPickers" @placeBet="handleTestConfirmBet" />
        </div>
      </div>
    </div>

    <BetConfirmModal
      ref="betConfirmModal"
      :show-confirm-loading="showConfirmLoading"
      :on-confirm="handleConfirmBet"
      :on-cancel="handleCancelBet"
    />

    <BetErrorModal ref="betErrorModal" />
  </div>
</template>
