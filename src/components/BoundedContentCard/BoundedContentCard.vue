<script setup lang="ts"></script>
<template>
  <div class="font-noto-sans-tc text-txt-base">
    <div class="card flex-1">
      <div
        class="flex w-full items-center justify-between rounded-t-[var(--rounded-box)] bg-bw-800 px-[15px] py-[8px]"
      >
        <slot name="header"></slot>
      </div>
    </div>
    <slot></slot>
    <div
      class="flex w-full items-center justify-center rounded-b-[var(--rounded-box)] bg-bw-800 px-[15px] py-[8px]"
    >
      <slot name="footer"></slot>
    </div>
  </div>
</template>
