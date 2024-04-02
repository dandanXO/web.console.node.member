<script setup lang="ts">
interface Props {
  ballIndex: number
}

const { ballIndex } = defineProps<Props>()
</script>
<template>
  <div>Ball {{ ballIndex }}</div>
</template>
