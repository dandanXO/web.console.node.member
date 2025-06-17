<script setup lang="ts">
import { computed, ref, watch } from 'vue'

interface Props {
  type?: 'center' | 'bottom'
  showCancel?: boolean
  cancelLocaleKey?: string
  showConfirm?: boolean
  showConfirmLoading?: boolean
  confirmLocaleKey?: string
  showSubtitle?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'center',
  showCancel: true,
  cancelLocaleKey: 'cancel',
  showConfirm: true,
  confirmLocaleKey: 'confirm',
  showSubtitle: true,
})

const emit = defineEmits(['cancel', 'confirm', 'afterClose'])

const open = defineModel<boolean>()

const modalRef = ref<HTMLDialogElement | null>(null)

const isBottom = computed(() => props.type === 'bottom')

const close = () => {
  open.value = false
  emit('afterClose')
}

watch(
  open,
  (v) => {
    /**
     * NOTE (SL-562):
     * 當  dialog 開啟時同時可能會有 toast 訊息時，要使用 show() 而非 showModal(),
     * 因為 showModal() 會導致 dialog 被瀏覽器注入到 #top-level, 此時 toast 訊息的 z-index
     * 便無法顯示在最上層。（Ref: https://github.com/saadeghi/daisyui/issues/2858#issuecomment-2722128665）
     */
    v && modalRef.value?.show()
    !v && modalRef.value?.close()
  },
  { immediate: true },
)

defineExpose({ close })
</script>

<template>
  <dialog
    ref="modalRef"
    class="mobile-modal modal bg-[#00000066]"
    :class="{ 'modal-bottom': isBottom }"
  >
    <div
      class="modal-box flex flex-col overflow-hidden bg-bw-200 p-0"
      :class="{
        'w-[calc(100%-20px)] rounded-lg': !isBottom,
        'mt-[70px] max-h-[calc(100dvh-70px)] w-full rounded-t-lg shadow-[-2px_4px_0_#00000040]':
          isBottom,
      }"
    >
      <slot name="header">
        <div
          class="header flex min-h-11 items-center justify-center font-arial text-lg font-bold text-[#4A4A4A]"
        >
          <slot name="title" />

          <button
            class="absolute right-0 top-0 flex min-h-11 w-11 items-center justify-center focus-visible:outline-none"
            @click="close()"
          >
            <img class="h-4 w-4" src="@/assets/images/bottom-modal-close-icon.svg" alt="close" />
          </button>
        </div>
      </slot>

      <div
        v-if="showSubtitle"
        class="flex min-h-9 items-center justify-center bg-bw-100 font-noto-sans-tc text-base font-medium text-txt-card-tit"
      >
        <slot name="subtitle" />
      </div>

      <slot />

      <slot name="footer">
        <div class="align-center flex justify-center gap-2.5 bg-bw-100 p-1.5">
          <button
            v-if="showCancel"
            class="btn h-10 min-h-10 rounded-lg border-none bg-txt-card-base px-[10px] font-noto-sans-tc font-bold text-white"
            @click="$emit('cancel')"
          >
            {{ $t(`mobileModal.${cancelLocaleKey}`) }}
          </button>

          <button
            v-if="showConfirm"
            class="btn h-10 min-h-10 rounded-lg border-none bg-main-700 px-[10px] font-noto-sans-tc font-bold text-white"
            :class="{ 'pointer-events-none  bg-wave-gray': showConfirmLoading }"
            @click="$emit('confirm')"
          >
            <span v-if="showConfirmLoading" class="loading loading-spinner loading-xs absolute" />
            <!-- 使用 invisible 維持 button 原有寬度 -->
            <span :class="{ invisible: showConfirmLoading }">
              {{ $t(`mobileModal.${confirmLocaleKey}`) }}
            </span>
          </button>
        </div>
      </slot>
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
