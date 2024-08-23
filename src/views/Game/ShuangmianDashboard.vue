<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import { useI18n } from 'vue-i18n'

import { useGameStore, useSocketStore } from '@/stores'
import BaseModal from '@/components/BaseModal'
import { type SocketResponseData, type Order, ErrorCode } from '@/types'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { betErrorMap } from '@/utils/constants'
import { useIsComponentActive } from '@/composables'
import ShuangmianNumberPicker from './ShuangmianNumberPicker.vue'
import BetConfirmModal from './BetConfirmModal.vue'

const toast = useToast()
const { t } = useI18n()
const { isComponentActive } = useIsComponentActive()
const gameStore = useGameStore()
const socketStore = useSocketStore()

const betConfirmModal = ref<InstanceType<typeof BetConfirmModal> | null>(null)
const betErrorModal = ref<InstanceType<typeof BaseModal> | null>(null)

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

      <template v-if="gameStore.currentPlayId === 'TEMA'">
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

    <BaseModal
      ref="betErrorModal"
      show-close-button
      :show-cancel-button="false"
      @onConfirmModal="betErrorModal?.close()"
      class="min-w-[500px]"
    >
      <template v-slot:title>
        <div
          class="absolute bottom-[-10px] left-[-20px] right-[-20px] border-b border-[#ECECEC]"
        ></div>
        <div class="flex items-center text-[16px] font-[700]">
          <img
            src="/src/assets/images/warning-icon.svg"
            alt="Warning"
            class="mr-[8px] h-[20px] w-[20px]"
          />
          {{ $t('shuangmianDashboard.betHint') }}
        </div>
      </template>

      <div
        v-for="betError in gameStore.testBetErrors"
        :key="betError.code"
        class="mb-[15px] mt-[30px] flex flex-col gap-[5px]"
      >
        <div class="text-txt-card-title text-[14px] font-[700]">
          {{ betErrorMap[betError.code] || $t('shuangmianDashboard.betErrorPlaceholder') }}
        </div>

        <div class="text-[14px]] flex items-center gap-[5px]">
          {{ $t('shuangmianDashboard.ballNumber') }}
          <div v-for="number in betError.numbers" :key="number" class="font-[400]">
            {{ number }}
          </div>
        </div>

        <div
          class="divider my-[5px] before:h-[1px] before:bg-[#E8E8E8] after:h-[1px] after:bg-[#E8E8E8]"
        ></div>
      </div>
    </BaseModal>
  </div>
</template>
