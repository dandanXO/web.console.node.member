<script setup lang="ts">
import { ref } from 'vue'

import BaseModal from '@/components/BaseModal'
import { useBetStore } from '@/stores'
import { getErrorMessageKey } from '@/utils/error'
import { isShuangmianPlayType } from '@/utils/play'

const betStore = useBetStore()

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
      v-for="error in betStore.danmaTestBetErrors"
      :key="error.code"
      class="mb-[15px] mt-[30px] flex flex-col gap-[5px]"
    >
      <div class="text-txt-card-title text-[14px] font-[700]">
        {{
          $t(`errorCode.${getErrorMessageKey(error.code)}`) ||
          $t('shuangmianDashboard.betErrorPlaceholder')
        }}
      </div>

      <div class="text-[14px]] flex items-center gap-[5px]">
        {{ $t('shuangmianDashboard.ballNumber') }}
        <div v-for="(item, idx) in error.numbers" :key="item.number" class="font-[500]">
          {{ item.number }}
          <span>{{ idx !== (error.numbers?.length ?? 0) - 1 ? ',' : '' }}</span>
        </div>
        <div v-for="(item, idx) in error.symbols" :key="item.symbol" class="font-[500]">
          <template v-if="item.play_id === 'QIUSE'">
            {{ $t(`qiuse.${item.symbol}`) }}
            {{ idx < (error.symbols?.length ?? 0) - 1 ? '、' : '' }}
          </template>
          <template v-else>
            {{ isShuangmianPlayType(item.play_id) ? $t(`shuangmian.${item.symbol}`) : item.symbol }}
            <span>{{ idx !== (error.symbols?.length ?? 0) - 1 ? ',' : '' }}</span>
          </template>
        </div>
      </div>

      <div
        class="divider my-[5px] before:h-[1px] before:bg-[#E8E8E8] after:h-[1px] after:bg-[#E8E8E8]"
      ></div>
    </div>
  </BaseModal>
</template>
