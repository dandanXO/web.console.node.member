<script setup lang="ts">
import { ref } from 'vue'

defineOptions({
  inheritAttrs: false,
})

interface Props {
  title?: string
  titleClass?: string
  bodyClass?: string
  confirmButtonText?: string
  cancelButtonText?: string
  showCloseButton?: boolean
  showConfirmButton?: boolean
  showConfirmLoading?: boolean
  showCancelButton?: boolean
  disableBackdrop?: boolean
}
withDefaults(defineProps<Props>(), {
  showConfirmButton: true,
  showConfirmLoading: false,
  showCancelButton: true,
  disableBackdrop: false,
})

const dialogRef = ref<HTMLDialogElement | null>(null)

const emit = defineEmits<{
  (e: 'onCloseModal'): void
  (e: 'onCancelModal'): void
  (e: 'onConfirmModal'): void
}>()

defineExpose({
  showModal() {
    if (dialogRef.value) {
      /**
       * NOTE (SL-562):
       * 當  dialog 開啟時同時可能會有 toast 訊息時，要使用 show() 而非 showModal(),
       * 因為 showModal() 會導致 dialog 被瀏覽器注入到 #top-level, 此時 toast 訊息的 z-index
       * 便無法顯示在最上層。（Ref: https://github.com/saadeghi/daisyui/issues/2858#issuecomment-2722128665）
       */
      dialogRef.value.show()
    }
  },
  close() {
    if (dialogRef.value) {
      dialogRef.value.close()
    }
  },
})

const handleCloseModal = () => {
  emit('onCloseModal')
  emit('onCancelModal')
}
</script>
<template>
  <dialog ref="dialogRef" class="modal bg-[#00000066]">
    <div
      class="modal-box px-[20px] py-[10px] text-[14px] font-[400] text-txt-card-base"
      v-bind="$attrs"
    >
      <div class="relative mb-[10px] flex items-center" :class="titleClass">
        <div class="flex items-center text-[16px] font-bold leading-[30px] text-txt-card-tit">
          <slot name="title">{{ title }}</slot>
        </div>
        <img
          v-show="showCloseButton"
          class="ml-auto mr-[-15px] h-[40px] w-[40px] cursor-pointer p-[10px]"
          src="@/assets/images/modal-close-icon.svg"
          alt="close button"
          @click="handleCloseModal"
        />
      </div>
      <div :class="bodyClass">
        <slot />
      </div>
      <div class="flex items-center justify-center gap-[10px] pt-[10px]">
        <!-- TODO: Make into SFC (PillButton) -->
        <button
          v-if="showCancelButton"
          class="btn h-fit min-h-[30px] rounded-[20px] border-[#666] bg-[#666] px-[20px] py-[5px] text-[12px] font-[700] text-white hover:border-txt-card-tit hover:bg-txt-card-tit"
          @click="emit('onCancelModal')"
        >
          {{ cancelButtonText || $t('modal.cancel') }}
        </button>
        <!-- TODO: Make into SFC (PillButton) -->
        <button
          v-if="showConfirmButton"
          class="btn h-fit min-h-[30px] rounded-[20px] border-main-700 bg-main-700 px-[20px] py-[5px] text-[13px] font-[700] text-white hover:border-main-900 hover:bg-main-900"
          :class="{ 'pointer-events-none border-wave-gray bg-wave-gray': showConfirmLoading }"
          @click="emit('onConfirmModal')"
        >
          <span v-if="showConfirmLoading" class="loading loading-spinner loading-xs absolute" />
          <!-- 使用 invisible 維持 button 原有寬度 -->
          <span :class="{ invisible: showConfirmLoading }">
            {{ confirmButtonText || $t('modal.confirm') }}
          </span>
        </button>
      </div>
    </div>
    <form v-if="!disableBackdrop" method="dialog" class="modal-backdrop">
      <button class="cursor-default" @click="emit('onCloseModal')">Close</button>
    </form>
  </dialog>
</template>
