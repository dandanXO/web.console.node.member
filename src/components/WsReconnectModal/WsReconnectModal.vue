<script setup lang="ts">
import { ref, watchEffect } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'

import { useSocketStore, useAuthStore } from '@/stores'
import BaseModal from '@/components/BaseModal'
import PillButton from '@/components/PillButton'

const modalRef = ref<InstanceType<typeof BaseModal> | null>(null)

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
    :show-confirm-button="false"
    :show-cancel-button="false"
    :disable-backdrop="true"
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

    <template #customFooter>
      <PillButton
        class="border-main-700 bg-main-700 text-white hover:border-main-900 hover:bg-main-900"
        @click="handleReconnect"
      >
        {{ $t('reconnectModal.reconnect') }}
      </PillButton>

      <PillButton
        class="border-main-700 bg-main-700 text-white hover:border-main-900 hover:bg-main-900"
        @click="handleLogout"
      >
        {{ $t('reconnectModal.logout') }}
      </PillButton>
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
