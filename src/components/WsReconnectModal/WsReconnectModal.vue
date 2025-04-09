<script setup lang="ts">
import { ref, watchEffect } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'

import { useSocketStore, useUserStore } from '@/stores'
import BaseModal from '@/components/BaseModal'

const modalRef = ref<InstanceType<typeof BaseModal> | null>(null)

const socketStore = useSocketStore()
const userStore = useUserStore()
const { status, isReconnectFailed } = storeToRefs(socketStore)
const route = useRoute()

const handleLogout = () => {
  userStore.logout()
  modalRef.value?.close()
}

// Show modal when status changes to non-OPEN
watchEffect(() => {
  if (route.name === 'login') {
    modalRef.value?.close()
    return
  }

  if (status.value !== 'OPEN') {
    modalRef.value?.showModal()
  } else {
    modalRef.value?.close()
  }
})
</script>

<template>
  <BaseModal
    ref="modalRef"
    model-class="w-[500px] max-w-[initial]"
    :confirm-button-text="$t('reconnectModal.confirm')"
    :show-cancel-button="false"
    :show-confirm-button="status === 'CLOSED' && isReconnectFailed"
    :disable-backdrop="true"
    @on-confirm-modal="handleLogout()"
  >
    <template #title>
      <div class="flex w-full items-center">
        <img
          class="mr-[10px] block w-[21px]"
          src="@/assets/images/warning-icon.svg"
          alt="warning"
        />
        {{ $t('reconnectModal.title') }}
      </div>
    </template>

    <div class="flex min-h-[80px] items-center justify-center text-txt-card-tit">
      <div
        v-show="status === 'CONNECTING' || (status === 'CLOSED' && !isReconnectFailed)"
        class="font-[700]"
      >
        {{ $t('reconnectModal.reconnecting') }}
      </div>
      <div v-show="status === 'CLOSED' && isReconnectFailed" class="font-[700]">
        {{ $t('reconnectModal.disconnected') }}
      </div>
    </div>
  </BaseModal>
</template>
