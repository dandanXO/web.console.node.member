<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div
    class="flex w-screen items-center justify-center gap-[40px] bg-[#e2e2e2] bg-gradient-to-r from-black/0 to-black/5 px-6 py-6 text-txt-base"
  >
    <div class="mr-auto text-[30px] font-[700] text-main-900 drop-shadow-[0_1px_0_#fff]">
      SuperLottery
    </div>

    <!-- TODO: Icons for each router link -->
    <RouterLink class="hover:text-txt-tit" to="/game-1">
      {{ $t('lobbyNav.kickOffResult') }}
    </RouterLink>
    <RouterLink class="hover:text-txt-tit" to="/game-1">
      {{ $t('lobbyNav.reports') }}
    </RouterLink>
    <RouterLink class="hover:text-txt-tit" to="/game-1">
      {{ $t('lobbyNav.ledger') }}
    </RouterLink>
    <RouterLink class="hover:text-txt-tit" to="/game-1">
      {{ $t('lobbyNav.gameRules') }}
    </RouterLink>
    <RouterLink class="hover:text-txt-tit" to="/game-1">
      {{ $t('lobbyNav.announcements') }}
    </RouterLink>

    <!-- TODO: Functions & CSS -->
    <div class="ml-auto">User info panel</div>
  </div>
</template>
