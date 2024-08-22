<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import { useI18n } from 'vue-i18n'

import { useGameStore, useSocketStore } from '@/stores'
import BaseModal from '@/components/BaseModal'
import { type SocketResponseData, type Order, ErrorCode } from '@/types'
import { isErrorCodeWithinSeries } from '@/utils/error'
import { useIsComponentActive } from '@/composables'
import ShuangmianNumberPicker from './ShuangmianNumberPicker.vue'

const toast = useToast()
const { t } = useI18n()
const { isComponentActive } = useIsComponentActive()
const gameStore = useGameStore()
const socketStore = useSocketStore()

const betConfirmModal = ref<InstanceType<typeof BaseModal> | null>(null)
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
  socketStore.on('RSP.POST.bet', (data: SocketResponseData<{ orders: Order[] }>) => {
    if (!isComponentActive.value) return

    if (data.err === ErrorCode.success) {
      betConfirmModal.value?.showModal()
    } else if (isErrorCodeWithinSeries(data.err, ErrorCode.bet)) {
      betErrorModal.value?.showModal()
    } else {
      toast.error(t('errors.betFailed'))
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

    <BaseModal
      ref="betConfirmModal"
      :confirm-button-text="$t('shuangmianDashboard.betConfirm')"
      show-close-button
      @onConfirmModal="handleConfirmBet"
      @onCloseModal="betConfirmModal?.close()"
      class="min-w-[500px]"
    >
      <template v-slot:title>
        <div
          class="absolute bottom-[-10px] left-[-20px] right-[-20px] border-b border-[#ECECEC]"
        ></div>
        <div class="flex items-center text-[16px] font-[700]">
          {{ gameStore.currentGameInfo?.name }}
          <span class="px-[5px] text-[16px] font-[700] text-wave-blue">
            {{ gameStore.currentGameInfo?.span?.code }}
          </span>
          {{ $t('shuangmianDashboard.span') }}
        </div>
      </template>

      <!-- TODO: 一個玩法一個 Row (make into SFC), v-for -->
      <div class="mb-[15px] mt-[30px] flex flex-col">
        <!-- TODO: From WS -->
        <div class="text-txt-card-title text-[14px] font-[700]">號碼 - 特碼</div>

        <!-- TODO: v-for from WS -->
        <div class="grid w-full grid-cols-2 content-between items-center justify-between">
          <div class="flex items-center gap-[5px] p-[5px]">
            <span class="text-[15px] font-[700] text-wave-blue">06</span>
            <span>@</span>
            <span class="text-[15px] font-[400] text-wave-red">48.26</span>
            <span class="text-[14px] font-[700] text-txt-base">$500</span>
          </div>
          <div class="flex items-center gap-[5px] p-[5px]">
            <span class="text-[15px] font-[700] text-wave-blue">07</span>
            <span>@</span>
            <span class="text-[15px] font-[400] text-wave-red">48.26</span>
            <span class="text-[14px] font-[700] text-txt-base">$500</span>
          </div>
          <div class="flex items-center gap-[5px] p-[5px]">
            <span class="text-[15px] font-[700] text-wave-blue">13</span>
            <span>@</span>
            <span class="text-[15px] font-[400] text-wave-red">48.26</span>
            <span class="text-[14px] font-[700] text-txt-base">$500</span>
          </div>
          <div class="flex items-center gap-[5px] p-[5px]">
            <span class="text-[15px] font-[700] text-wave-blue">22</span>
            <span>@</span>
            <span class="text-[15px] font-[400] text-wave-red">48.26</span>
            <span class="text-[14px] font-[700] text-txt-base">$500</span>
          </div>
          <div class="flex items-center gap-[5px] p-[5px]">
            <span class="text-[15px] font-[700] text-wave-blue">28</span>
            <span>@</span>
            <span class="text-[15px] font-[400] text-wave-red">48.26</span>
            <span class="text-[14px] font-[700] text-txt-base">$500</span>
          </div>
          <div class="flex items-center gap-[5px] p-[5px]">
            <span class="text-[15px] font-[700] text-wave-blue">37</span>
            <span>@</span>
            <span class="text-[15px] font-[400] text-wave-red">48.26</span>
            <span class="text-[14px] font-[700] text-txt-base">$500</span>
          </div>
          <div class="flex items-center gap-[5px] p-[5px]">
            <span class="text-[15px] font-[700] text-wave-blue">45</span>
            <span>@</span>
            <span class="text-[15px] font-[400] text-wave-red">48.26</span>
            <span class="text-[14px] font-[700] text-txt-base">$500</span>
          </div>
          <div class="flex items-center gap-[5px] p-[5px]">
            <span class="text-[15px] font-[700] text-wave-blue">49</span>
            <span>@</span>
            <span class="text-[15px] font-[400] text-wave-red">48.26</span>
            <span class="text-[14px] font-[700] text-txt-base">$500</span>
          </div>
        </div>

        <!-- TODO: Conditional divider if not the end of orders list -->
      </div>

      <!-- 總覽 -->
      <div
        class="font-arial mx-[-20px] flex items-center justify-center bg-bw-100 px-4 py-2 text-[15px] font-[700]"
      >
        <div class="text-txt-card-title font-[700]">
          {{ $t('shuangmianDashboard.slipsCount') }}
        </div>
        <div
          class="divider divider-horizontal mx-[5px] w-[5px] before:w-[1px] before:bg-[#C8C8C8] after:w-[1px] after:bg-[#C8C8C8]"
        ></div>
        <!-- TODO: Data from WS -->
        <div class="font-[700] text-wave-blue">3</div>

        <div class="text-txt-card-title ml-auto font-[700]">
          {{ $t('shuangmianDashboard.betAmount') }}
        </div>
        <div
          class="divider divider-horizontal mx-[5px] w-[5px] before:w-[1px] before:bg-[#C8C8C8] after:w-[1px] after:bg-[#C8C8C8]"
        ></div>
        <!-- TODO: Data from WS -->
        <div class="font-[700] text-wave-red">14400</div>
      </div>
    </BaseModal>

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

      <!-- TODO: 一個玩法一個 Row (make into SFC), v-for -->
      <div class="mb-[15px] mt-[30px] flex flex-col gap-[5px]">
        <!-- TODO: From WS -->
        <div class="text-txt-card-title text-[14px] font-[700]">單筆限額錯誤</div>

        <div class="text-[14px]] flex items-center gap-[5px]">
          球號

          <!-- v-for numbers here -->
          <div class="font-[400]">1</div>
          <div class="font-[400]">2</div>
          <div class="font-[400]">3</div>
          <div class="font-[400]">4</div>
          <div class="font-[400]">5</div>
          <div class="font-[400]">6</div>
          <div class="font-[400]">7</div>
          <div class="font-[400]">8</div>
          <div class="font-[400]">9</div>
          <div class="font-[400]">10</div>
        </div>

        <div
          class="divider my-[5px] before:h-[1px] before:bg-[#E8E8E8] after:h-[1px] after:bg-[#E8E8E8]"
        ></div>
      </div>
    </BaseModal>
  </div>
</template>
