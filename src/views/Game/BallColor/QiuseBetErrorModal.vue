<script setup lang="ts">
import { ref } from 'vue'

import BaseModal from '@/components/BaseModal'
import { useGameStore } from '@/stores'
import { betErrorMap } from '@/utils/constants'

const gameStore = useGameStore()

const modal = ref<InstanceType<typeof BaseModal> | null>(null)

const showModal = () => {
  modal.value?.showModal()
}

defineExpose({
  showModal,
})
</script>

<template>
  <BaseModal
    ref="modal"
    :title="$t('shuangmianDashboard.betFailed')"
    :show-cancel-button="false"
    @onConfirmModal="modal?.close()"
  >
    <template v-slot:title>
      <div
        class="absolute bottom-[-10px] left-[-20px] right-[-20px] border-b border-[#ECECEC]"
      ></div>
      <div class="flex items-center text-[16px] font-[700]">
        <img
          src="@/assets/images/warning-icon.svg"
          alt="Warning"
          class="mr-[8px] h-[20px] w-[20px]"
        />
        {{ $t('shuangmianDashboard.betHint') }}
      </div>
    </template>

    <div
      v-for="error in gameStore.qiuseTestBetErrors"
      :key="error.code"
      class="mb-[15px] mt-[30px] flex flex-col gap-[5px]"
    >
      <div class="text-txt-card-title text-[14px] font-[700]">
        {{ betErrorMap[error.code] || $t('shuangmianDashboard.betErrorPlaceholder') }}
      </div>

      <div v-if="error.errorInfo.length > 0" class="text-[14px]] flex items-center gap-[5px]">
        <span class="font-[roboto] font-[400]">
          {{
            error.errorInfo[0].number === 'special'
              ? $t('ballColor.tema')
              : error.errorInfo[0].number
          }}
        </span>

        <div
          v-for="(errorInfo, index) in error.errorInfo"
          :key="errorInfo.number"
          class="font-[roboto] font-[500]"
        >
          {{ $t(`ballColor.${errorInfo.symbol}`) }}
          {{ index < error.errorInfo.length - 1 ? '、' : '' }}
        </div>
      </div>

      <div
        class="divider my-[5px] before:h-[1px] before:bg-[#E8E8E8] after:h-[1px] after:bg-[#E8E8E8]"
      ></div>
    </div>
  </BaseModal>
</template>
