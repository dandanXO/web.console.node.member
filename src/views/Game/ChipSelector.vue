<script setup lang="ts">
interface Props {
  chips: number[]
  onChipClick: (chip: number) => void
}

defineProps<Props>()
</script>

<template>
  <div
    tabindex="0"
    class="custom-gradient dropdown-top-auto dropdown-content z-[1] mb-[5px] flex min-h-[47px] w-[186px] gap-[8px] rounded-[8px] px-[10px] py-[8px] shadow"
  >
    <div
      v-for="chip in chips"
      :key="chip"
      class="flex cursor-pointer flex-col items-center"
      @click="onChipClick(chip)"
    >
      <img
        :src="`/src/assets/images/chip-${chip}.svg`"
        :alt="chip.toString()"
        class="h-[30px] w-[50px]"
      />
    </div>
  </div>
</template>

<style scoped>
.custom-gradient {
  background: linear-gradient(0deg, #ececec 0%, #ececec 100%), #2e2e2e;
}
</style>
