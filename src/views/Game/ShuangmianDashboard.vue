<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'

import { type SocketResponseData, type Order, type DetailPlayType, ErrorCode } from '@/types'
import { useGameStore, useSocketStore } from '@/stores'
import { useIsComponentActive } from '@/composables'
import BetActions from '@/components/BetActions'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { isShuangmianPlayType } from '@/utils/play'

import ShuangmianNumberPicker from './ShuangmianNumberPicker.vue'
import BetConfirmModal from './BetConfirmModal.vue'
import BetErrorModal from './BetErrorModal.vue'

const toast = useToast()
const { t } = useI18n()
const { isComponentActive } = useIsComponentActive()
const gameStore = useGameStore()
const socketStore = useSocketStore()

const betConfirmModal = ref<InstanceType<typeof BetConfirmModal> | null>(null)
const betErrorModal = ref<InstanceType<typeof BetErrorModal> | null>(null)

const handleClearNumberPickers = () => {
  gameStore.resetNumberPickers()
}

const handleTestConfirmBet = () => {
  gameStore.postShuangmianBetsToWs({ isTest: true })
}

const handleConfirmBet = () => {
  gameStore.postShuangmianBetsToWs()
}

const bindEvents = () => {
  // WS: 03.99
  socketStore.on('RSP.POST.bet', (data: SocketResponseData<{ test: boolean; orders: Order[] }>) => {
    if (!isComponentActive.value) return

    const isRspFromShuangmian = data.msg.orders.every((order) =>
      isShuangmianPlayType(order.play_id as DetailPlayType),
    )
    if (!isRspFromShuangmian) return

    if (data.msg.test) {
      if (data.err === ErrorCode.success) {
        betConfirmModal.value?.showModal()
      } else if (isErrorCodeWithinSeries(data.err, ErrorCode.bet)) {
        betErrorModal.value?.showModal()
      } else {
        toast.error(t('shuangmianDashboard.betFailed'))
      }
    } else {
      if (data.err === ErrorCode.success) {
        toast.success(t('shuangmianDashboard.betSuccess'))
        betConfirmModal.value?.close()
      } else {
        toast.error(t('shuangmianDashboard.betFailed'))
      }
    }
  })
}

onMounted(() => {
  bindEvents()
})

onBeforeUnmount(() => {
  gameStore.clearShuangmianBets()
})
</script>
<template>
  <div class="flex min-w-[200px] flex-col font-noto-sans-tc text-txt-base">
    <!-- Title bar -->
    <div class="flex items-center rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
      <div class="text-[14px] font-[700] leading-[23px] text-white">
        <template v-if="gameStore.currentPlayId === 'QUANCHE'">
          {{ $t('shuangmianDashboard.quancheTitle') }}
        </template>
        <template v-if="gameStore.currentPlayId === 'TEMA'">
          {{ $t('shuangmianDashboard.temaTitle') }}
        </template>
        <template v-if="gameStore.currentPlayId === 'ZHENGMA'">
          {{
            $t('shuangmianDashboard.number') +
            gameStore.zhengmaBallIndex +
            $t('shuangmianDashboard.zhengmaTitle')
          }}
        </template>
      </div>
    </div>

    <!-- Inputs -->
    <div class="flex flex-1 flex-col bg-white py-[10px]">
      <template v-if="gameStore.currentPlayId === 'QUANCHE'">
        <ShuangmianNumberPicker
          title-color="wave-red"
          :title-text="$t('shuangmianDashboard.quancheBiggerThan')"
          symbol="NS_L"
        />

        <ShuangmianNumberPicker
          title-color="wave-blue"
          :title-text="$t('shuangmianDashboard.quancheSmallerThan')"
          symbol="NS_S"
        />

        <ShuangmianNumberPicker
          title-color="wave-red"
          :title-text="$t('shuangmianDashboard.oddNumber')"
          symbol="NS_O"
        />

        <ShuangmianNumberPicker
          title-color="wave-blue"
          :title-text="$t('shuangmianDashboard.evenNumber')"
          symbol="NS_E"
        />
      </template>

      <template v-if="gameStore.currentPlayId === 'TEMA' || gameStore.currentPlayId === 'ZHENGMA'">
        <ShuangmianNumberPicker
          title-color="wave-red"
          :title-text="$t('shuangmianDashboard.temaBiggerThan')"
          symbol="L"
        />

        <ShuangmianNumberPicker
          title-color="wave-blue"
          :title-text="$t('shuangmianDashboard.temaSmallerThan')"
          symbol="S"
        />

        <ShuangmianNumberPicker
          title-color="wave-red"
          :title-text="$t('shuangmianDashboard.sumBig')"
          symbol="DS_L"
        />

        <ShuangmianNumberPicker
          title-color="wave-blue"
          :title-text="$t('shuangmianDashboard.sumSmall')"
          symbol="DS_S"
        />

        <ShuangmianNumberPicker
          title-color="wave-red"
          :title-text="$t('shuangmianDashboard.sumOdd')"
          symbol="DS_O"
        />

        <ShuangmianNumberPicker
          title-color="wave-blue"
          :title-text="$t('shuangmianDashboard.sumEven')"
          symbol="DS_E"
        />

        <ShuangmianNumberPicker
          title-color="wave-red"
          :title-text="$t('shuangmianDashboard.oddNumber')"
          symbol="O"
        />

        <ShuangmianNumberPicker
          title-color="wave-blue"
          :title-text="$t('shuangmianDashboard.evenNumber')"
          symbol="E"
        />
      </template>
    </div>

    <!-- Buttons -->
    <div
      class="flex items-center justify-center gap-[5px] rounded-b-[20px] bg-bw-100 px-[10px] py-[8px]"
    >
      <BetActions @clearAll="handleClearNumberPickers" @placeBet="handleTestConfirmBet" />
    </div>

    <BetConfirmModal
      ref="betConfirmModal"
      :on-confirm="handleConfirmBet"
      :on-cancel="() => betConfirmModal?.close()"
    />

    <BetErrorModal ref="betErrorModal" />
  </div>
</template>
