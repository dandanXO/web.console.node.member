<script setup lang="ts">
const { isDark = false } = defineProps<{
  isDark?: boolean
}>()
</script>

<template>
  <div
    :class="[
      'flex flex-1 flex-col items-center',
      {
        'bg-[url(@/assets/images/game-bg.jpeg)] bg-cover bg-center': isDark,
        'lobby-bg': !isDark,
      },
    ]"
  >
    <slot />
  </div>
</template>

<style scoped>
.lobby-bg {
  background:
    linear-gradient(0deg, rgba(226, 226, 226, 0.75) 0%, rgba(226, 226, 226, 0.75) 100%),
    url('@/assets/images/lobby-bg.jpeg') lightgray 50% / cover no-repeat;
}
</style>
