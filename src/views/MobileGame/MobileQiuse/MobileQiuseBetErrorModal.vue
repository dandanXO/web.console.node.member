<script setup lang="ts">
import { ref } from 'vue'

import { useGameStore } from '@/stores'
import { getErrorMessageKey } from '@/utils/error'
import { MobileModal } from '@/components/MobileModal'

defineEmits<{ (e: 'close'): void }>()

const open = ref(false)

const gameStore = useGameStore()

const showModal = () => {
  open.value = true
}

const close = () => {
  open.value = false
}

defineExpose({ showModal, close })
</script>

<template>
  <MobileModal
    :show-cancel="false"
    :show-subtitle="false"
    v-model="open"
    @confirm="$emit('close')"
    @after-close="$emit('close')"
  >
    <template #title>
      <div class="flex items-center text-lg font-bold text-[#4A4A4A]">
        <img alt="Warning" src="@/assets/images/warning-icon.svg" class="mr-2 h-5 w-5" />
        {{ $t('mobileModal.betWarning') }}
      </div>
    </template>

    <div class="flex flex-col gap-2.5 bg-white p-5">
      <div
        v-for="error in gameStore.qiuseTestBetErrors"
        class="flex flex-col gap-1 border-b border-[#E8E8E8] pb-2 text-sm"
        :key="error.code"
      >
        <div class="font-noto-sans-tc font-bold text-txt-card-tit">
          {{
            $t(`errorCode.${getErrorMessageKey(error.code)}`) ||
            $t('mobileModal.betErrorPlaceholder')
          }}
        </div>

        <div class="flex items-center gap-[5px] text-txt-card-base">
          <span class="t min-w-fit font-noto-sans-tc text-[14px]">{{
            $t('mobileModal.ballNumber')
          }}</span>
          <div class="flex flex-wrap gap-[2px]">
            <span
              v-for="(errorInfo, index) in error.errorInfo"
              :key="errorInfo.number"
              class="pt-0.5 font-roboto font-medium"
            >
              {{ $t(`qiuse.${errorInfo.symbol}`)
              }}{{ index < error.errorInfo.length - 1 ? '、' : '' }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </MobileModal>
</template>
