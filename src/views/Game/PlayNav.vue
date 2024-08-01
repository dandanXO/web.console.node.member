<script setup lang="ts"></script>
<template>
  <div class="w-full p-[20px]">
    <div class="flex justify-center gap-3 rounded-[100px] bg-[#363636] p-[8px]">
      <!-- TODO: Tune icons & CSS for each router link -->
      <RouterLink class="text-txt-base-dark hover:text-white" to="/game-1">
        {{ $t('play.QUANCHE') }}
      </RouterLink>
      <RouterLink class="text-txt-base-dark hover:text-white" to="/game-1">
        {{ $t('play.TEMA') }}
      </RouterLink>
      <RouterLink class="text-txt-base-dark hover:text-white" to="/game-1">
        {{ $t('play.ZHENGMA') }}
      </RouterLink>
    </div>
  </div>
</template>
