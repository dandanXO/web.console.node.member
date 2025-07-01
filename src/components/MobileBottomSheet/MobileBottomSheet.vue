<script setup lang="ts">
defineProps<{
  open?: boolean
  /** bottom sheet title */
  title?: string
}>()

defineEmits(['close'])
</script>

<template>
  <Teleport to="body">
    <div v-if="open">
      <!-- overlay -->
      <div class="fixed inset-0 z-40 bg-black bg-opacity-60" @click="$emit('close')"></div>

      <!-- bottom sheet內容 -->
      <div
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
    </div>
  </Teleport>
</template>

<style scoped lang="scss">
.header {
  background: linear-gradient(180deg, #ffec87 6.5%, #ffdc66 20%, #ffdc66 33%, #f8af3e 100%);
}
</style>
