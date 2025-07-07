<script setup lang="ts">
import { mergeClasses } from '@/utils/classes'

defineProps<{ disabled?: boolean }>()
</script>
<template>
  <button
    type="button"
    :class="
      mergeClasses(
        'btn h-fit min-h-[30px] cursor-pointer rounded-[20px] px-[20px] font-noto-sans-tc text-[12px] font-[500] disabled:bg-[#D2D2D2] disabled:text-white',
        $attrs.class ?? '',
      )
    "
    :disabled="disabled"
  >
    <slot></slot>
  </button>
</template>
