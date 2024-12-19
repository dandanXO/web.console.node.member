<script setup lang="ts">
const open = defineModel({ default: false })

const tensCount = 5
</script>

<template>
  <Transition name="slide-down">
    <div
      v-show="open"
      class="bg-[#E6E6E6] font-noto-sans-tc text-sm font-medium text-txt-card-base"
    >
      <div class="flex items-center gap-2 px-1.5 py-1">
        <div class="flex min-w-11 items-center justify-center">頭數</div>

        <div
          class="flex h-9 flex-1 items-center justify-center rounded-lg bg-bw-200 px-3 py-2 hover:bg-main-700 hover:text-white"
          v-for="n in tensCount"
          :key="n"
        >
          {{ n }}
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: max-height 0.5s;
}

.slide-down-enter-to,
.slide-down-leave-from {
  overflow: hidden;
  max-height: 400px;
}

.slide-down-enter-from,
.slide-down-leave-to {
  overflow: hidden;
  max-height: 0;
}
</style>
