<script setup lang="ts">
defineProps<{ open?: boolean }>()
</script>

<template>
  <Teleport to="body">
    <div
      v-show="open"
      class="overflow:hidden fixed bottom-0 w-full rounded-t-lg bg-bw-200 shadow-[-2px_4px_0_#00000040]"
    >
      <slot />
    </div>
  </Teleport>
</template>
