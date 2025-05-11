<!-- TODO: rename danma -->
<script setup lang="ts">
import { ref } from 'vue'

import { useBetStore } from '@/stores'
import { getErrorMessageKey } from '@/utils/error'
import { isShuangmianPlayType } from '@/utils/play'
import { MobileModal } from '@/components/MobileModal'

defineEmits<{ (e: 'close'): void }>()

const open = ref(false)

const betStore = useBetStore()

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
        v-for="error in betStore.danmaTestBetErrors"
        class="flex flex-col gap-1 border-b border-[#E8E8E8] pb-2 text-sm"
        :key="error.code"
      >
        <div class="text-txt-card-title font-noto-sans-tc font-bold">
          {{
            $t(`errorCode.${getErrorMessageKey(error.code)}`) ||
            $t('mobileModal.betErrorPlaceholder')
          }}
        </div>

        <div class="flex items-center gap-[5px] text-txt-card-base">
          <span class="min-w-fit self-start font-noto-sans-tc">{{
            $t('mobileModal.ballNumber')
          }}</span>
          <div class="flex flex-wrap gap-[2px]">
            <span
              v-for="(item, idx) in error.numbers"
              :key="item.number"
              class="pt-0.5 font-roboto font-medium"
            >
              <span>{{ item.number }}</span>
              <span>{{ idx !== (error.numbers?.length ?? 0) - 1 ? ',' : '' }}</span>
            </span>
            <span
              v-for="(item, idx) in error.symbols"
              :key="item.symbol"
              class="pt-0.5 font-roboto font-medium"
            >
              <span>
                {{
                  isShuangmianPlayType(item.play_id) ? $t(`shuangmian.${item.symbol}`) : item.symbol
                }}
              </span>
              <span>{{ idx !== (error.symbols?.length ?? 0) - 1 ? ',' : '' }}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  </MobileModal>
</template>
