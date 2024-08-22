<script setup lang="ts">
import { ref } from 'vue'

defineOptions({
  inheritAttrs: false,
})

interface Props {
  title?: string
  confirmButtonText?: string
  cancelButtonText?: string
  showCloseButton?: boolean
  showConfirmButton?: boolean
  showCancelButton?: boolean
}
withDefaults(defineProps<Props>(), {
  showConfirmButton: true,
  showCancelButton: true,
})

const dialogRef = ref<HTMLDialogElement | null>(null)

const emit = defineEmits<{
  (e: 'onCloseModal'): void
  (e: 'onConfirmModal'): void
}>()

defineExpose({
  showModal() {
    if (dialogRef.value) {
      dialogRef.value.showModal()
    }
  },
  close() {
    if (dialogRef.value) {
      dialogRef.value.close()
    }
  },
})
</script>
<template>
  <dialog ref="dialogRef" class="modal">
    <div
      class="modal-box px-[20px] py-[10px] text-[14px] font-[400] text-txt-card-base"
      v-bind="$attrs"
    >
      <div class="relative mb-[10px] flex items-center">
        <div class="text-txt-card-title flex items-center text-[16px] font-bold leading-[30px]">
          <slot name="title">{{ title }}</slot>
        </div>
        <img
          v-show="showCloseButton"
          class="ml-auto mr-[-15px] h-[40px] w-[40px] cursor-pointer p-[10px]"
          src="/src/assets/images/modal-close-icon.svg"
          alt="close button"
          @click="emit('onCloseModal')"
        />
      </div>
      <slot />
      <div class="flex items-center justify-center gap-[10px] pt-[10px]">
        <!-- TODO: Make into SFC (PillButton) -->
        <button
          v-if="showCancelButton"
          class="btn h-fit min-h-[30px] rounded-[20px] border-[#A3A3A3] bg-[#B4B4B4] px-[20px] py-[5px] text-[12px] font-[700] text-white hover:border-[#A3A3A3] hover:bg-[#B4B4B4]"
          @click="emit('onCloseModal')"
        >
          {{ cancelButtonText || $t('modal.cancel') }}
        </button>
        <!-- TODO: Make into SFC (PillButton) -->
        <button
          v-if="showConfirmButton"
          class="btn h-fit min-h-[30px] rounded-[20px] border-main-700 bg-main-700 px-[20px] py-[5px] text-[13px] font-[700] text-white hover:border-main-700 hover:bg-main-400"
          @click="emit('onConfirmModal')"
        >
          {{ confirmButtonText || $t('modal.confirm') }}
        </button>
      </div>
    </div>
    <form method="dialog" class="modal-backdrop">
      <button class="cursor-default" @click="emit('onCloseModal')">Close</button>
    </form>
  </dialog>
</template>
