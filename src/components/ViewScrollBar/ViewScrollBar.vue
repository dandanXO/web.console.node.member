<template>
  <div class="scrollbar relative max-h-full overflow-auto">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.scrollbar {
  scrollbar-gutter: stable;
}
@supports selector(::-webkit-scrollbar) {
  .scrollbar::-webkit-scrollbar-thumb {
    background: #ccc;
    border-radius: 10px;
    &:hover {
      background: #7d7d7d;
    }
  }
  .scrollbar::-webkit-scrollbar-track {
    background: rgba(238, 238, 238, 0);
    border-radius: 10px;
    box-shadow: none;
    &:hover {
      background: rgba(196, 196, 196, 0.4);
    }
  }
  .scrollbar::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
}
</style>
