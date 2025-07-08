<script setup lang="ts">
const { overlay = true } = defineProps<{
  open?: boolean
  overlay?: boolean
  /** bottom sheet title */
  title?: string
}>()

defineEmits(['close'])
</script>

<template>
  <Teleport to="body">
    <div>
      <!-- overlay -->
      <Transition name="overlay-fade">
        <div
          v-if="open && overlay"
          class="fixed inset-0 z-40 bg-black bg-opacity-60"
          @click="$emit('close')"
        ></div>
      </Transition>

      <!-- bottom sheet內容 -->
      <Transition name="bottom-sheet-slide">
        <div
          v-if="open"
          class="fixed bottom-0 z-50 w-full overflow-hidden rounded-t-lg shadow-[-2px_4px_0_#00000040]"
        >
          <div v-if="title" class="header relative flex h-[44px] items-center justify-center">
            <div class="text-[18px] font-bold text-[#4A4A4A]">{{ title }}</div>
            <button class="absolute right-0 top-0 h-[44px] w-[44px]" @click="$emit('close')">
              <img src="@/assets/images/mobile/close-icon.svg" alt="close button" />
            </button>
          </div>
          <slot />
        </div>
      </Transition>
    </div>
  </Teleport>
</template>

<style scoped lang="scss">
.header {
  background: linear-gradient(180deg, #ffec87 6.5%, #ffdc66 20%, #ffdc66 33%, #f8af3e 100%);
}

// bottom sheet 進場/離場動畫
.bottom-sheet-slide-enter-active,
.bottom-sheet-slide-leave-active {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.bottom-sheet-slide-enter-from,
.bottom-sheet-slide-leave-to {
  transform: translateY(100%);
}
.bottom-sheet-slide-enter-to,
.bottom-sheet-slide-leave-from {
  transform: translateY(0);
}

// overlay 淡入淡出動畫
.overlay-fade-enter-active,
.overlay-fade-leave-active {
  transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.overlay-fade-enter-from,
.overlay-fade-leave-to {
  opacity: 0;
}
.overlay-fade-enter-to,
.overlay-fade-leave-from {
  opacity: 1;
}
</style>
