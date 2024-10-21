<script setup lang="ts">
const navId = defineModel()
</script>

<template>
  <div role="tablist" class="mobile-quanche-nav tabs-boxed tabs">
    <a
      role="tab"
      class="tab"
      :class="{ 'tab-active': navId === 'numbers' }"
      @click="navId = 'numbers'"
    >
      號碼
    </a>
    <a
      role="tab"
      class="tab"
      :class="{ 'tab-active': navId === 'shuangmian' }"
      @click="navId = 'shuangmian'"
    >
      雙面
    </a>
    <a
      role="tab"
      class="tab"
      :class="{ 'tab-active': navId === 'express' }"
      @click="navId = 'express'"
    >
      快選
    </a>
  </div>
</template>

<style scoped lang="scss">
.mobile-quanche-nav.tabs {
  @apply rounded-none bg-[#494949] px-0 py-0;

  .tab {
    @apply h-[29px] font-noto-sans-tc text-[15px] font-medium text-bw-200;

    &.tab-active {
      @apply rounded-none bg-gradient-to-b from-primary to-[#f2c369] text-white;
    }
  }
}
</style>
