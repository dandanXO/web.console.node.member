<script setup lang="ts">
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
</script>

<template>
  <OverlayScrollbarsComponent
    defer
    :options="{ scrollbars: { autoHide: 'move', theme: 'os-theme-light' } }"
  >
    <slot />
  </OverlayScrollbarsComponent>
</template>

<style>
@import 'overlayscrollbars/overlayscrollbars.css';
</style>
