<script setup lang="ts">
defineProps<{ pillar: number }>()
</script>

<template>
  <div class="flex h-[638px] min-w-[55px] flex-col gap-px">
    <div
      class="flex h-7 items-center justify-center bg-bw-200 font-roboto font-bold text-txt-card-base"
    >
      {{ pillar }}
    </div>

    <div
      class="scrollbar flex flex-1 flex-col items-center gap-[5px] overflow-y-auto bg-bw-100 py-[3px]"
    >
      <div
        class="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-bw-600 font-[Montserrat] text-[15px] font-bold text-white"
        v-for="i in 30"
        :key="i"
      >
        {{ (i + 1).toString().padStart(2, '0') }}
      </div>
    </div>

    <div class="flex h-9 items-center justify-center bg-bw-200">X</div>
  </div>
</template>
