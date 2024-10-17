<script setup lang="ts"></script>

<template>
  <div role="tablist" class="mobile-play-navbar tabs tabs-bordered w-full text-white">
    <button role="tab" class="tab">二三四星</button>
    <button role="tab" class="tab tab-active">全車</button>
    <button role="tab" class="tab">特碼</button>
    <button role="tab" class="tab">正碼</button>
  </div>
</template>

<style scoped lang="scss">
.mobile-play-navbar {
  & > button.tab {
    background: linear-gradient(to bottom, #1010101a, #ffec875e) !important;
  }

  & > button.tab.tab-active {
    color: theme('colors.txt-card-tit');
    background-color: white;
    border-color: theme('colors.main-700');
  }
}
</style>
