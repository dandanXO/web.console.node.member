<script setup lang="ts">
interface Props {
  rate: string
  number: string
  locked?: boolean
  marked?: boolean
  selected?: boolean
  ballClass?: string | Record<string, boolean> | Array<string | Record<string, boolean>>
  rateClass?: string | Record<string, boolean> | Array<string | Record<string, boolean>>
}

defineProps<Props>()
</script>

<template>
  <div class="relative flex h-[56px] w-[63px] pt-4" :class="{ 'pointer-events-none': locked }">
    <div
      class="absolute left-1/2 flex h-[39px] w-[41px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[20px] font-black shadow-[0_0_4px_0_#00000040]"
      :class="ballClass"
      style="font-family: Arial Black"
    >
      {{ number }}

      <div
        v-if="marked"
        class="absolute bottom-0 left-1/2 h-[7px] w-[7px] -translate-x-1/2 translate-y-1 rounded-full bg-[#FBCC2D]"
      ></div>
    </div>

    <div
      class="h-10 w-full rounded-[3px] bg-white px-1 pt-5 text-center font-roboto text-[15px] font-black shadow-[0_0_4px_0_#FFFFFFBD]"
      :class="rateClass"
    >
      {{ rate }}
    </div>
  </div>
</template>
