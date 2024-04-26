<script setup lang="ts"></script>

<template>
  <div
    class="flex w-screen items-center justify-between bg-[#2E2E2E] bg-gradient-to-r from-black/0 to-black/5 px-6 py-6 text-txt-base-dark"
  >
    <RouterLink
      class="mr-auto text-[30px] font-[700] text-main-900 drop-shadow-[0_1px_0_rgba(255,255,255,0.4)]"
      to="/"
    >
      SuperLottery
    </RouterLink>

    <!-- TODO: Tune icons & CSS for each router link -->
    <div class="nav-links flex items-center justify-center">
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        <div class="flex items-center justify-center gap-1">
          <img class="h-[13px] w-[13px]" src="/src/assets/images/home-icon.svg" alt="Lobby" />
          {{ $t('gameNav.lobby') }}
        </div>
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.announcementsHistory') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.contactUs') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.rules') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.currentRoundBetReceipts') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.personalInfo') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.changePassword') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.gameResults') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.betReceipts') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.ledger') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.reports') }}
      </RouterLink>
      <RouterLink class="px-2 hover:text-white" :to="{ name: 'lobby' }">
        {{ $t('gameNav.interconnectGameReports') }}
      </RouterLink>
    </div>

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
<style scoped lang="scss">
.nav-links {
  & > :not(:last-child) {
    border-right: 2px solid #ffffff30;
  }
}
</style>
