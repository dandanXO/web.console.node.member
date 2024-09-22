<script setup lang="ts"></script>
<template>
  <div class="font-noto-sans-tc text-txt-base">
    <div class="card flex-1">
      <div
        class="flex w-full items-center justify-between rounded-t-[var(--rounded-box)] bg-bw-800 px-[15px] py-[8px]"
      >
        <slot name="headerContent"></slot>
      </div>
    </div>
    <div class="flex">
      <slot name="bodyContent"></slot>
    </div>
    <div
      class="flex w-full items-center justify-center rounded-b-[var(--rounded-box)] bg-bw-800 px-[15px] py-[8px]"
    >
      <slot name="footerContent"></slot>
    </div>
  </div>
</template>
