<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import { useI18n } from 'vue-i18n'

import { useGameStore, useSocketStore } from '@/stores'
import { type SocketResponseData, type Order, ErrorCode } from '@/types'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { useIsComponentActive } from '@/composables'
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
  gameStore.postCurrentBetsToWs({ isTest: true })
}

const handleConfirmBet = () => {
  gameStore.postCurrentBetsToWs()
}

const bindEvents = () => {
  socketStore.on('RSP.POST.bet', (data: SocketResponseData<{ test: boolean; orders: Order[] }>) => {
    if (!isComponentActive.value) return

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
        />

        <ShuangmianNumberPicker
          title-color="wave-blue"
          :title-text="$t('shuangmianDashboard.quancheSmallerThan')"
        />
      </template>

      <template v-if="gameStore.currentPlayId === 'TEMA' || gameStore.currentPlayId === 'ZHENGMA'">
        <ShuangmianNumberPicker
          title-color="wave-red"
          :title-text="$t('shuangmianDashboard.temaBiggerThan')"
        />

        <ShuangmianNumberPicker
          title-color="wave-blue"
          :title-text="$t('shuangmianDashboard.temaSmallerThan')"
        />

        <ShuangmianNumberPicker
          title-color="wave-red"
          :title-text="$t('shuangmianDashboard.sumBig')"
        />

        <ShuangmianNumberPicker
          title-color="wave-blue"
          :title-text="$t('shuangmianDashboard.sumSmall')"
        />

        <ShuangmianNumberPicker
          title-color="wave-red"
          :title-text="$t('shuangmianDashboard.sumOdd')"
        />

        <ShuangmianNumberPicker
          title-color="wave-blue"
          :title-text="$t('shuangmianDashboard.sumEven')"
        />
      </template>

      <ShuangmianNumberPicker
        title-color="wave-red"
        :title-text="$t('shuangmianDashboard.oddNumber')"
      />

      <ShuangmianNumberPicker
        title-color="wave-blue"
        :title-text="$t('shuangmianDashboard.evenNumber')"
      />
    </div>

    <!-- Buttons -->
    <div
      class="flex items-center justify-center gap-[5px] rounded-b-[20px] bg-bw-100 px-[10px] py-[8px]"
    >
      <button
        class="btn h-fit min-h-fit rounded-[100px] border-none bg-[#666] px-[12px] py-[4px] text-[13px] font-[700] text-white hover:bg-txt-card-tit"
        @click="handleClearNumberPickers"
      >
        {{ $t('shuangmianDashboard.clearAll') }}
      </button>

      <button
        class="btn btn-primary h-fit min-h-fit rounded-[100px] px-[12px] py-[4px] text-[13px] font-[700] text-white"
        @click="handleTestConfirmBet"
      >
        {{ $t('shuangmianDashboard.sendBets') }}
      </button>
    </div>

    <BetConfirmModal
      ref="betConfirmModal"
      :on-confirm="handleConfirmBet"
      :on-cancel="() => betConfirmModal?.close()"
    />

    <BetErrorModal ref="betErrorModal" />
  </div>
</template>
