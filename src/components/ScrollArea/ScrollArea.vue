<script setup lang="ts">
import { computed } from 'vue'
import { merge } from 'lodash-es'
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'

type Options = InstanceType<typeof OverlayScrollbarsComponent>['options']

const defaultOptions: Options = { scrollbars: { autoHide: 'move', theme: 'os-theme-light' } }

const props = defineProps<{ options?: Options }>()

const mergedOptions = computed(() => merge(defaultOptions, props.options))
</script>

<template>
  <OverlayScrollbarsComponent defer :options="mergedOptions">
    <slot />
  </OverlayScrollbarsComponent>
</template>
