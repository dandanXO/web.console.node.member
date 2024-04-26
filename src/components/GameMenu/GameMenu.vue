<script setup lang="ts"></script>
<template>
  <div class="w-full p-[20px]">
    <div class="flex justify-center gap-3 rounded-[100px] bg-[#363636] p-[8px]">
      <!-- TODO: Tune icons & CSS for each router link -->
      <RouterLink class="text-txt-base-dark hover:text-white" to="/game-1">
        {{ $t('gameMenu.specialNumber') }}
      </RouterLink>
      <RouterLink class="text-txt-base-dark hover:text-white" to="/game-1">
        {{ $t('gameMenu.singleUnit') }}
      </RouterLink>
      <RouterLink class="text-txt-base-dark hover:text-white" to="/game-1">
        {{ $t('gameMenu.multiUnits') }}
      </RouterLink>
      <RouterLink class="text-txt-base-dark hover:text-white" to="/game-1">
        {{ $t('gameMenu.taihao') }}
      </RouterLink>
      <RouterLink class="text-txt-base-dark hover:text-white" to="/game-1">
        {{ $t('gameMenu.tianpeng') }}
      </RouterLink>
      <RouterLink class="text-txt-base-dark hover:text-white" to="/game-1">
        {{ $t('gameMenu.tewei3') }}
      </RouterLink>
      <RouterLink class="text-txt-base-dark hover:text-white" to="/game-1">
        {{ $t('gameMenu.taocan') }}
      </RouterLink>
      <RouterLink class="text-txt-base-dark hover:text-white" to="/game-1">
        {{ $t('gameMenu.selfBuzhong') }}
      </RouterLink>
      <RouterLink class="text-txt-base-dark hover:text-white" to="/game-1">
        {{ $t('gameMenu.expressEnter') }}
      </RouterLink>
    </div>
  </div>
</template>
