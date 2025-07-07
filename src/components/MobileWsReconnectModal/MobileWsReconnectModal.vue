<script setup lang="ts">
import { ref, watchEffect } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'

import { useSocketStore, useAuthStore } from '@/stores'
import PillButton from '@/components/PillButton'

const modalRef = ref<HTMLDialogElement | null>(null)

const socketStore = useSocketStore()
const authStore = useAuthStore()
const { status, isReconnectFailed } = storeToRefs(socketStore)
const route = useRoute()

const handleReconnect = async () => {
  await socketStore.waitForWsConnection()
  modalRef.value?.close()
}

const handleLogout = () => {
  authStore.logout()
  modalRef.value?.close()
}

// Show modal when status changes to non-OPEN
watchEffect(() => {
  if (route.name === 'login') {
    modalRef.value?.close()
    return
  }

  if (status.value !== 'OPEN') {
    modalRef.value?.show()
  } else {
    modalRef.value?.close()
  }
})
</script>

<template>
  <dialog ref="modalRef" class="mobile-modal modal bg-[#00000066]">
    <div
      class="modal-box flex w-[calc(100%-20px)] flex-col overflow-hidden rounded-lg bg-bw-100 p-0"
    >
      <div
        class="header flex min-h-11 items-center justify-center font-arial text-lg font-bold text-[#4A4A4A]"
      >
        <div class="flex w-full items-center justify-center">
          <img
            class="mr-[10px] block w-[21px]"
            src="@/assets/images/warning-icon.svg"
            alt="warning"
          />
          {{ $t('reconnectModal.title') }}
        </div>

        <button
          class="absolute right-0 top-0 flex min-h-11 w-11 items-center justify-center outline-none focus:outline-none focus-visible:outline-none"
          @click="modalRef?.close()"
        >
          <img class="h-4 w-4" src="@/assets/images/bottom-modal-close-icon.svg" alt="close" />
        </button>
      </div>

      <div
        class="flex min-h-[77px] items-center justify-center bg-white font-noto-sans-tc text-txt-card-tit"
      >
        <div
          v-show="status === 'CONNECTING' || (status === 'CLOSED' && !isReconnectFailed)"
          class="text-[14px] font-[700]"
        >
          {{ $t('reconnectModal.reconnecting') }}
        </div>
        <div v-show="status === 'CLOSED' && isReconnectFailed" class="text-[14px] font-[700]">
          {{ $t('reconnectModal.disconnected') }}
        </div>
      </div>

      <div class="align-center flex justify-center gap-2.5 bg-bw-100 p-1.5">
        <PillButton
          class="btn h-10 min-h-10 w-[58px] rounded-lg border-none bg-main-700 px-[10px] font-noto-sans-tc font-bold text-white"
          @click="handleReconnect"
        >
          {{ $t('reconnectModal.reconnect') }}
        </PillButton>

        <PillButton
          class="btn h-10 min-h-10 w-[58px] rounded-lg border-none bg-main-700 px-[10px] font-noto-sans-tc font-bold text-white"
          @click="handleLogout"
        >
          {{ $t('reconnectModal.logout') }}
        </PillButton>
      </div>
    </div>
  </dialog>
</template>

<style scoped lang="scss">
.mobile-modal {
  .header {
    background: linear-gradient(180deg, #ffec87 6.5%, #ffdc66 20%, #ffdc66 33%, #f8af3e 100%);
  }
}
</style>
