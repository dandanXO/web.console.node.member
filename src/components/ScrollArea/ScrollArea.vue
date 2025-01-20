<template>
  <OverlayScrollbarsComponent
    defer
    :options="{ scrollbars: { autoHide: 'move', theme: 'os-theme-light' } }"
  >
    <slot />
  </OverlayScrollbarsComponent>
</template>

<script setup lang="ts">
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
</script>

<style>
@import 'overlayscrollbars/overlayscrollbars.css';
</style>
