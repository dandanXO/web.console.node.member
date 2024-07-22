<script setup lang="ts">
import { ref } from 'vue'

import { useAuthStore } from '@/stores'

const authStore = useAuthStore()

interface linkData {
  id: string
  url: string
  iconUrl: string
  text: string
}

interface allowanceData {
  id: string
  amount: number
  usedAmount: number
  text: string
}

const linkArray = ref<Array<linkData>>([])
linkArray.value.push({ id: 'kickOff', url: '/game-1', iconUrl: '/src/assets/images/kickoff-icon.svg', text: 'kickOffResult' })
linkArray.value.push({ id: 'reports', url: '/game-1', iconUrl: '/src/assets/images/reports-icon.svg', text: 'reports' })
linkArray.value.push({ id: 'ledger', url: '/game-1', iconUrl: '/src/assets/images/ledger-icon.svg', text: 'ledger' })
linkArray.value.push({ id: 'rules', url: '/game-1', iconUrl: '/src/assets/images/rules-icon.svg', text: 'gameRules' })
linkArray.value.push({ id: 'announcements', url: '/game-1', iconUrl: '/src/assets/images/announcements-icon.svg', text: 'announcements' })
linkArray.value.push({ id: 'profile', url: '/game-1', iconUrl: '/src/assets/images/profile-icon.svg', text: 'personalInfo' })

const allowanceArray = ref<Array<allowanceData>>([])
allowanceArray.value.push({ id: 'total', amount: 1000000, usedAmount: 2650, text: 'totalAllowance' })
allowanceArray.value.push({ id: 'package', amount: 0, usedAmount: 0, text: 'packageAllowance' })
allowanceArray.value.push({ id: 'deposit', amount: 0, usedAmount: 0, text: 'deposit' })
allowanceArray.value.push({ id: 'game', amount: 0, usedAmount: 0, text: 'gameAllowance' })
</script>

<template>
  <div
    class="flex w-full items-center justify-center gap-[40px] bg-[#e2e2e2] bg-gradient-to-r from-black/0 to-black/5 px-5 text-txt-base">
    <div class="mr-auto select-none text-[30px] font-[700] text-main-900 drop-shadow-[0_1px_0_#fff]">
      SuperLottery
    </div>

    <RouterLink v-for="link in linkArray" class="hover:text-txt-tit function-btn opacity-60 hover:opacity-100"
      :key="link.id" :to="link.url">
      <div class="flex flex-col items-center text-center p-[5px]">
        <div class="lobby-icon h-[40px] w-[40px]" :style="{ mask: 'url(' + link.iconUrl + ') 0% 0% / cover' }">
        </div>
        <div class="font-[500] text-sm font-noto-sans-tc">
          {{ $t('lobbyNav.' + link.text) }}
        </div>
      </div>
    </RouterLink>

    <div class="flex ml-auto px-2.5 py-3.5 relative font-noto-sans-tc">
      <details class="dropdown static">
        <summary class="flex cursor-pointer relative">
          <div class="m-[3px] user-icon h-[44px] w-[44px]"></div>
          <div class="absolute right-0 bottom-0 rounded-full bg-main-700">
            <img src="/src/assets/images/arrow-down-icon.svg">
          </div>
        </summary>
        <div
          class="dropdown-content bg-white rounded-b-lg z-[1] pt-2.5 pb-[15px] px-2.5 mt-[14px] right-0 shadow-[0_0_13px_0_rgba(0,0,0,0.45)]">
          <table class="table-auto dropdown-table text-nowrap">
            <tbody>
              <tr v-for="allowance in allowanceArray" :key="allowance.id">
                <td>{{ $t('lobbyNav.' + allowance.text) }}</td>
                <td class="text-wave-blue">{{ allowance.amount }}</td>
                <td>{{ $t('lobbyNav.usedAllowanceShort') }}</td>
                <td class="text-wave-red">{{ allowance.usedAmount }}</td>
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
          <span class="text-wave-blue font-[700]">{{ allowanceArray[0].amount }}</span>
          [{{ $t('lobbyNav.usedAllowance') }}
          <span class="text-wave-red font-[700]">{{ allowanceArray[0].usedAmount }}</span>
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
}


.lobby-icon {
  background-color: theme('colors.txt-base');
}

.function-btn:hover {

  .lobby-icon {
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
