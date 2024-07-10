<script setup lang="ts">
import { ref } from 'vue'

import { useAuthStore } from '@/stores'

const authStore = useAuthStore()

const totalAllowance = ref(1000000)
const usedTotalAllowance = ref(2650)
const packageAllowance = ref(0)
const usedPackageAllowance = ref(0)
const deposit = ref(0)
const usedDeposit = ref(0)
const gameAllowance = ref(0)
const usedGameAllowance = ref(0)
</script>

<template>
  <div
    class="flex w-full items-center justify-center gap-[40px] bg-[#e2e2e2] bg-gradient-to-r from-black/0 to-black/5 px-5 text-txt-base">
    <div class="mr-auto select-none text-[30px] font-[700] text-main-900 drop-shadow-[0_1px_0_#fff]">
      SuperLottery
    </div>

    <RouterLink class="hover:text-txt-tit function-btn opacity-60 hover:opacity-100" to="/game-1">
      <div class="flex flex-col items-center p-[5px]">
        <div class="kickoff-icon h-[40px] w-[40px]"></div>
        <div class="font-[500] text-sm font-noto-sans-tc">
          {{ $t('lobbyNav.kickOffResult') }}
        </div>
      </div>
    </RouterLink>
    <RouterLink class="hover:text-txt-tit function-btn opacity-60 hover:opacity-100" to="/game-1">
      <div class="flex flex-col items-center p-[5px]">
        <div class="reports-icon h-[40px] w-[40px]"></div>
        <div class="font-[500] text-sm font-noto-sans-tc">
          {{ $t('lobbyNav.reports') }}
        </div>
      </div>
    </RouterLink>
    <RouterLink class="hover:text-txt-tit function-btn opacity-60 hover:opacity-100" to="/game-1">
      <div class="flex flex-col items-center p-[5px]">
        <div class="ledger-icon h-[40px] w-[40px]"></div>
        <div class="font-[500] text-sm font-noto-sans-tc">
          {{ $t('lobbyNav.ledger') }}
        </div>
      </div>
    </RouterLink>
    <RouterLink class="hover:text-txt-tit function-btn opacity-60 hover:opacity-100" to="/game-1">
      <div class="flex flex-col items-center p-[5px]">
        <div class="rules-icon h-[40px] w-[40px]"></div>
        <div class="font-[500] text-sm font-noto-sans-tc">
          {{ $t('lobbyNav.gameRules') }}
        </div>
      </div>
    </RouterLink>
    <RouterLink class="hover:text-txt-tit function-btn opacity-60 hover:opacity-100" to="/game-1">
      <div class="flex flex-col items-center p-[5px]">
        <div class="announcements-icon h-[40px] w-[40px]"></div>
        <div class="font-[500] text-sm font-noto-sans-tc">
          {{ $t('lobbyNav.announcements') }}
        </div>
      </div>
    </RouterLink>
    <RouterLink class="hover:text-txt-tit function-btn opacity-60 hover:opacity-100" to="/game-1">
      <div class="flex flex-col items-center p-[5px]">
        <div class="personal-icon h-[40px] w-[40px]"></div>
        <div class="font-[500] text-sm font-noto-sans-tc">
          {{ $t('lobbyNav.personalInfo') }}
        </div>
      </div>
    </RouterLink>

    <!-- TODO: Functions & CSS -->
    <div class="flex ml-auto px-2.5 py-3.5 relative font-noto-sans-tc">
      <details class="dropdown static">
        <summary class="flex cursor-pointer relative">
          <div class="m-[3px] user-icon h-[44px] w-[44px]"></div>
          <div class="absolute right-0 bottom-0 rounded-full bg-main-700">
            <img src="/src/assets/images/arrowdrop-icon.svg">
          </div>
        </summary>
        <div
          class="dropdown-content bg-white rounded-b-lg z-[1] pt-2.5 pb-[15px] px-2.5 mt-[14px] right-0 shadow-[0_0_13px_0_rgba(0,0,0,0.45)]">
          <table class="table-auto dropdown-table text-nowrap">
            <tbody>
              <!-- row 1 -->
              <tr>
                <td>{{ $t('lobbyNav.totalAllowance') }}</td>
                <td class="text-wave-blue">{{ totalAllowance }}</td>
                <td>{{ $t('lobbyNav.usedAllowanceShort') }}</td>
                <td class="text-wave-red">{{ usedTotalAllowance }}</td>
              </tr>
              <!-- row 2 -->
              <tr>
                <td>{{ $t('lobbyNav.packageAllowance') }}</td>
                <td class="text-wave-blue">{{ packageAllowance }}</td>
                <td>{{ $t('lobbyNav.usedAllowanceShort') }}</td>
                <td class="text-wave-red">{{ usedPackageAllowance }}</td>
              </tr>
              <!-- row 3 -->
              <tr>
                <td>{{ $t('lobbyNav.deposit') }}</td>
                <td class="text-wave-blue">{{ deposit }}</td>
                <td>{{ $t('lobbyNav.usedAllowanceShort') }}</td>
                <td class="text-wave-red">{{ usedDeposit }}</td>
              </tr>
              <!-- row 4 -->
              <tr>
                <td>{{ $t('lobbyNav.gameAllowance') }}</td>
                <td class="text-wave-blue">{{ gameAllowance }}</td>
                <td>{{ $t('lobbyNav.usedAllowanceShort') }}</td>
                <td class="text-wave-red">{{ usedGameAllowance }}</td>
              </tr>
            </tbody>
          </table>
        </div>

      </details>
      <div ref="memberPanel"
        class="flex flex-col justify-center items-end font-[700] text-sm font-noto-sans-tc gap-[5px]">
        <div v-if="authStore.userInfo">
          <span class="font-[700]">{{ authStore.userInfo.username }}</span>
          <span class="font-[400]"> [{{ authStore.userInfo.name }}]</span>
        </div>
        <div class="font-[700] text-right">
          {{ $t('lobbyNav.totalAllowance') }}
          <span class="text-wave-blue font-[700]">{{ totalAllowance }}</span>
          [{{ $t('lobbyNav.usedAllowance') }}
          <span class="text-wave-red font-[700]">{{ usedTotalAllowance }}</span>
          ]
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.user-icon {
  mask: url('/src/assets/images/user-icon.svg');
  background-color: theme('colors.main-700');
  mask-size: cover;
  mask-repeat: no-repeat;
}

.arrowdrop-icon {
  mask: url('/src/assets/images/arrowdrop-icon.svg');
  mask-size: cover;
  mask-repeat: no-repeat;
}

.kickoff-icon {
  mask: url('/src/assets/images/kickoff-icon.svg');
}

.reports-icon {
  mask: url('/src/assets/images/reports-icon.svg');
}

.ledger-icon {
  mask: url('/src/assets/images/ledger-icon.svg');
}

.rules-icon {
  mask: url('/src/assets/images/rules-icon.svg');
}

.personal-icon {
  mask: url('/src/assets/images/personal-icon.svg');

}

.announcements-icon {
  mask: url('/src/assets/images/announcements-icon.svg');
}


.kickoff-icon,
.reports-icon,
.ledger-icon,
.rules-icon,
.personal-icon,
.announcements-icon {
  mask-size: cover;
  background-color: theme('colors.txt-base');
}

.function-btn:hover {

  .kickoff-icon,
  .reports-icon,
  .ledger-icon,
  .rules-icon,
  .personal-icon,
  .announcements-icon {
    background-color: theme('colors.main-900');
  }
}

.dropdown-table {
  td {
    padding-top: 5px;
    padding-bottom: 5px;
    padding-right: 10px;
    padding-left: 10px;
    font-weight: 500;
    font-size: 15px;
  }

  tr:not(:last-child) {
    border-color: #ECECEC;
    border-bottom-width: 1px;
  }
}
</style>
