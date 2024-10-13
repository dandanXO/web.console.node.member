<script setup lang="ts"></script>

<template>
  <div>
    <div class="mobile-header-bar flex items-center justify-center text-lg font-bold text-main-700">
      <div class="flex-1"></div>
      <div class="flex-1">
        <img src="@/assets/images/logo-brand.svg" class="mx-auto" />
      </div>

      <label for="super-lottery-drawer" class="flex-1">
        <img
          src="@/assets/images/mobile-menu.svg"
          class="label drawer-button ml-auto cursor-pointer"
        />
      </label>
    </div>
    <div>跑馬燈</div>
  </div>
</template>

<style lang="scss" scoped>
.mobile-header-bar {
  height: 44px;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.2) 100%),
    linear-gradient(0deg, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.1) 100%), var(--body, #2e2e2e);
}
</style>
