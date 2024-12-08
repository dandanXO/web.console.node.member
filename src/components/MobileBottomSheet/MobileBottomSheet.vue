<script setup lang="ts">
defineProps<{ open?: boolean }>()
</script>

<template>
  <Teleport to="body">
    <div
      v-show="open"
      class="fixed bottom-0 w-full overflow-hidden rounded-t-lg shadow-[-2px_4px_0_#00000040]"
    >
      <slot />
    </div>
  </Teleport>
</template>
