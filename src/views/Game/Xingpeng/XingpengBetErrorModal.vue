<script setup lang="ts">
import { ref } from 'vue'

import BaseModal from '@/components/BaseModal'
import { betErrorMap } from '@/utils/constants'
import { type SocketResponseData, type XingpengOrder, type XingpengPlayId } from '@/types'

const modal = ref<InstanceType<typeof BaseModal> | null>(null)

const playInOrders: string[] = [
  'XINGPENG2_LIANPENG',
  'XINGPENG3_LIANPENG',
  'XINGPENG4_LIANPENG',
  'XINGPENG5_LIANPENG',
  'XINGPENG2_ZHUPENG',
  'XINGPENG3_ZHUPENG',
  'XINGPENG4_ZHUPENG',
  'XINGPENG5_ZHUPENG',
  'XINGPENG3_LIANZHUPENG',
  'XINGPENG4_SHUANGLIANPENG',
] satisfies XingpengPlayId[]

const errors = ref<any[]>([])

const showModal = (data: SocketResponseData<{ test: boolean; orders: XingpengOrder[] }>) => {
  // 先依照星碰玩法排序
  data.msg.orders.sort(
    (a, b) => playInOrders.indexOf(a.play_id!) - playInOrders.indexOf(b.play_id!),
  )
  // 取出所有注單錯誤
  errors.value = data.msg.orders.flatMap((order) =>
    order.slips.map((slip) => ({ ...slip.error, play_id: order.play_id })),
  )
  // 顯示彈窗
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
    <template #title>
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
      v-for="error in errors"
      :key="error.code"
      class="mb-[15px] mt-[30px] flex flex-col gap-[5px]"
    >
      <div class="text-txt-card-title text-[14px] font-[700]">
        {{ betErrorMap[error.code] || $t('shuangmianDashboard.betErrorPlaceholder') }}
      </div>

      <div class="text-[14px]] flex items-center gap-[5px]">
        {{ $t('shuangmianDashboard.ballNumber') }}
        <div v-for="number in error.numbers" :key="number" class="font-[400]">
          {{ number }}
        </div>
      </div>

      <div
        class="divider my-[5px] before:h-[1px] before:bg-[#E8E8E8] after:h-[1px] after:bg-[#E8E8E8]"
      ></div>
    </div>
  </BaseModal>
</template>
