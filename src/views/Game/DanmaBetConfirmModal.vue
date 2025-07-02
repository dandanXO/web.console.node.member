<script setup lang="ts">
import { ref } from 'vue'

import { useBetStore, useGameStore, usePlayStore, useQuancheTemaZhengmaPlayStore } from '@/stores'
import BaseModal from '@/components/BaseModal'
import { isShuangmianPlayType, isTaihaoTewei3 } from '@/utils/play'
import type { DetailPlayType } from '@/types/play'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'

interface Props {
  showConfirmLoading?: boolean
}

interface Emits {
  (e: 'confirm'): void
  (e: 'dismiss'): void
}

defineProps<Props>()

defineEmits<Emits>()

const selfPlayStore = useQuancheTemaZhengmaPlayStore()
const gameStore = useGameStore()
const playStore = usePlayStore()
const betStore = useBetStore()
const modal = ref<InstanceType<typeof BaseModal> | null>(null)

const showModal = () => {
  modal.value?.showModal()
}

const close = () => {
  modal.value?.close()
}

defineExpose({ showModal, close })
</script>
<template>
  <BaseModal
    ref="modal"
    :confirm-button-text="$t('shuangmianDashboard.betConfirm')"
    :show-confirm-loading="showConfirmLoading"
    show-close-button
    @confirm="$emit('confirm')"
    @dismiss="$emit('dismiss')"
    class="min-w-[500px]"
  >
    <template v-slot:title>
      <div
        class="absolute bottom-[-10px] left-[-20px] right-[-20px] border-b border-[#ECECEC]"
      ></div>
      <div class="flex items-center text-[16px] font-[700]">
        {{ gameStore.currentGameSetting?.name }}
        <span class="px-[5px] text-[16px] font-[700] text-wave-blue">
          {{ gameStore.currentGameSetting?.span?.code }}
        </span>
        {{ $t('shuangmianDashboard.span') }}
      </div>
    </template>

    <div
      v-for="slip in betStore.testBetConfirmSlips"
      :key="slip.play_id"
      class="mb-[15px] mt-[30px] flex flex-col"
    >
      <div class="text-txt-card-title text-[14px] font-[700]">
        {{ $t(`play.${slip.play_id}`) }}

        <span v-if="playStore.currentMainPlayId === 'ZHENGMA'">
          - {{ $t('shuangmianDashboard.numberOfBall', { number: selfPlayStore.zhengmaBallIndex }) }}
        </span>
        <span v-if="playStore.currentMainPlayId === 'QIUSE'">
          - {{ $t(`qiuse.${slip.slipInfo[0].serial}`) }}
        </span>
      </div>

      <div class="grid w-full grid-cols-2 content-between items-center justify-between">
        <div
          v-for="info in slip.slipInfo"
          :key="info.number || info.symbol"
          class="flex items-center gap-[5px] p-[5px]"
        >
          <span v-if="isTaihaoTewei3(slip.play_id)" class="text-[15px] font-[700] text-wave-blue">
            {{ info.symbol }}
          </span>
          <span
            v-else-if="isShuangmianPlayType(slip.play_id as DetailPlayType)"
            class="text-[15px] font-[700] text-wave-blue"
          >
            {{ $t(`shuangmian.${info.symbol}`) }}
          </span>
          <span v-else-if="slip.play_id === 'QIUSE'">
            {{ $t(`qiuse.${info.symbol}`) }}
          </span>
          <span v-else class="text-[15px] font-[700] text-wave-blue">{{ info.number }}</span>
          <span>@</span>
          <span class="text-[15px] font-[400] text-wave-red">{{
            toFixedWithoutTrailingZero(info.reward_rate, 2)
          }}</span>
          <span class="text-[14px] font-[700] text-txt-base">${{ info.amount }}</span>
        </div>
      </div>

      <div
        v-show="
          slip.play_id !==
          betStore.testBetConfirmSlips[betStore.testBetConfirmSlips.length - 1].play_id
        "
        class="divider my-[5px] before:h-[1px] before:bg-[#E8E8E8] after:h-[1px] after:bg-[#E8E8E8]"
      ></div>
    </div>

    <!-- 底部總覽 -->
    <div
      class="mx-[-20px] flex items-center justify-center bg-bw-100 px-4 py-2 font-arial text-[15px] font-[700]"
    >
      <div class="text-txt-card-title font-[700]">
        {{ $t('shuangmianDashboard.slipsCount') }}
      </div>
      <div
        class="divider divider-horizontal mx-[5px] w-[5px] before:w-[1px] before:bg-[#C8C8C8] after:w-[1px] after:bg-[#C8C8C8]"
      ></div>
      <div class="font-[700] text-wave-blue">{{ betStore.testBetConfirmTotalSlips }}</div>

      <div class="text-txt-card-title ml-auto font-[700]">
        {{ $t('shuangmianDashboard.betAmount') }}
      </div>
      <div
        class="divider divider-horizontal mx-[5px] w-[5px] before:w-[1px] before:bg-[#C8C8C8] after:w-[1px] after:bg-[#C8C8C8]"
      ></div>
      <div class="font-[700] text-wave-red">{{ betStore.testBetConfirmTotalAmount }}</div>
    </div>
  </BaseModal>
</template>
