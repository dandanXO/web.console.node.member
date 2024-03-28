<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div
    class="flex w-screen items-center justify-center gap-2 bg-[#555555] bg-gradient-to-r from-black/0 to-black/5 px-6 py-6 text-txt-base-dark"
  >
    <RouterLink
      class="mr-auto text-[30px] font-[700] text-main-900 drop-shadow-[0_1px_0_rgba(255,255,255,0.4)]"
      to="/"
    >
      SuperLottery
    </RouterLink>

    <!-- TODO: Tune icons & CSS for each router link -->
    <RouterLink class="hover:text-white" to="/game-1">
      {{ $t('gameNav.lobby') }}
    </RouterLink>
    <RouterLink class="hover:text-white" to="/game-1">
      {{ $t('gameNav.announcementsHistory') }}
    </RouterLink>
    <RouterLink class="hover:text-white" to="/game-1">
      {{ $t('gameNav.contactUs') }}
    </RouterLink>
    <RouterLink class="hover:text-white" to="/game-1">
      {{ $t('gameNav.rules') }}
    </RouterLink>
    <RouterLink class="hover:text-white" to="/game-1">
      {{ $t('gameNav.currentRoundBetReceipts') }}
    </RouterLink>
    <RouterLink class="hover:text-white" to="/game-1">
      {{ $t('gameNav.personalInfo') }}
    </RouterLink>
    <RouterLink class="hover:text-white" to="/game-1">
      {{ $t('gameNav.changePassword') }}
    </RouterLink>
    <RouterLink class="hover:text-white" to="/game-1">
      {{ $t('gameNav.gameResults') }}
    </RouterLink>
    <RouterLink class="hover:text-white" to="/game-1">
      {{ $t('gameNav.betReceipts') }}
    </RouterLink>
    <RouterLink class="hover:text-white" to="/game-1">
      {{ $t('gameNav.ledger') }}
    </RouterLink>
    <RouterLink class="hover:text-white" to="/game-1">
      {{ $t('gameNav.reports') }}
    </RouterLink>
    <RouterLink class="hover:text-white" to="/game-1">
      {{ $t('gameNav.interconnectGameReports') }}
    </RouterLink>

    <!-- TODO: Functions & CSS -->
    <!-- TODO: Use state from game store's currentGameInfo -->
    <div class="ml-auto">
      Game info panel
      <!-- TODO: 期數 -->
      <!-- TODO: 開盤狀態 -->
      <!-- TODO: 開/封盤倒數 -->
    </div>
  </div>
</template>
