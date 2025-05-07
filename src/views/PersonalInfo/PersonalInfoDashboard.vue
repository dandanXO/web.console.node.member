<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

import { useAuthStore } from '@/stores'
import ChangePasswordModal from './ChangePasswordModal.vue'

const authStore = useAuthStore()
const { t } = useI18n()
const activeTabIndex = ref(0)
const changePasswordModalRef = ref<InstanceType<typeof ChangePasswordModal>>()
// TODO: tabs 從後端取得
const tabs = ref([
  {
    id: 0,
    name: t('games.LOTTOSIX'),
  },
  {
    id: 1,
    name: t('games.LOTTO649'),
  },
  {
    id: 2,
    name: t('games.LOTTO539'),
  },
  {
    id: 3,
    name: t('games.SYUANRD'),
  },
  {
    id: 4,
    name: t('games.LOTTO638'),
  },
  {
    id: 5,
    name: t('games.LOTTOCA5'),
  },
])

const handleOpenChangePasswordModal = () => {
  changePasswordModalRef.value?.showModal()
}

const mockRow = {
  playId: t('play.QUANCHE'),
  announcementTime: '2024-08-26 14:26:46',
  upperLimit: 48000,
  lowerLimit: 0,
  singleUpperLimit: 240000,
  rebateA: 27.23,
  oddsA: 5.93,
  rebate: '26.3%',
}

const mockData = Array.from({ length: 10 }, () => ({
  ...mockRow,
}))
</script>

<template>
  <div class="flex w-full min-w-[1400px] flex-1 flex-col items-center gap-5 p-5">
    <div class="flex w-[1400px] justify-between">
      <div
        class="flex h-[175px] w-[217px] flex-col items-center justify-center gap-[5px] rounded-[20px] border border-[#404040] bg-black/40"
      >
        <div class="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#363636]">
          <img src="@/assets/images/personal-user-icon.svg" />
        </div>
        <div class="font-roboto text-[14px] font-bold text-white">
          {{ authStore.userInfo?.username }}
        </div>

        <div class="mb-[5px] font-noto-sans-tc text-[14px] text-[#D9D9D9]">
          [ {{ authStore.userInfo?.name }} ]
        </div>

        <button
          class="rounded-xl bg-[#666] px-3 py-1 text-[13px] text-white"
          @click="handleOpenChangePasswordModal"
        >
          {{ $t('personalInfo.changePassword') }}
        </button>
      </div>
      <div
        class="flex h-[175px] w-[217px] flex-col items-center justify-center gap-[10px] rounded-[20px] border border-[#404040] bg-black/40"
      >
        <div class="font-noto-sans-tc text-[14px] text-[#D9D9D9]">
          {{ $t('personalInfo.betAmount') }}
        </div>
        <div class="font-roboto text-[32px] font-bold text-main-400">0</div>
      </div>
      <div
        class="flex h-[175px] w-[217px] flex-col items-center justify-center gap-[10px] rounded-[20px] border border-[#404040] bg-black/40"
      >
        <div class="font-noto-sans-tc text-[14px] text-[#D9D9D9]">
          {{ $t('personalInfo.totalAllowance') }}
        </div>
        <div class="font-roboto text-[32px] font-bold text-main-100">10000000</div>
      </div>
      <div
        class="flex h-[175px] w-[217px] flex-col items-center justify-center gap-[10px] rounded-[20px] border border-[#404040] bg-black/40"
      >
        <div class="font-noto-sans-tc text-[14px] text-[#D9D9D9]">
          {{ $t('personalInfo.remainAllowance') }}
        </div>
        <div class="font-roboto text-[32px] font-bold text-txt-plateB">997350</div>
      </div>
      <div
        class="flex h-[175px] w-[217px] flex-col items-center justify-center gap-[10px] rounded-[20px] border border-[#404040] bg-black/40"
      >
        <div class="font-noto-sans-tc text-[14px] text-[#D9D9D9]">
          {{ $t('personalInfo.maxBet') }}
        </div>
        <div class="font-roboto text-[32px] font-bold text-[#F27073]">997350</div>
      </div>
      <div
        class="flex h-[175px] w-[217px] flex-col items-center justify-center gap-[10px] rounded-[20px] border border-[#404040] bg-black/40"
      >
        <div class="font-noto-sans-tc text-[14px] text-[#D9D9D9]">
          {{ $t('personalInfo.minBet') }}
        </div>
        <div class="font-roboto text-[32px] font-bold text-white">0</div>
      </div>
    </div>
    <div
      class="flex h-[42px] w-[1400px] items-center justify-center gap-[15px] rounded-full border border-[#404040] bg-[#363636] font-noto-sans-tc text-[15px]"
    >
      <div
        v-for="(tab, index) in tabs"
        :key="tab.id"
        :class="{ 'border border-main-400': activeTabIndex === tab.id }"
        @click="activeTabIndex = index"
        class="cursor-pointer rounded-full px-3 py-1 leading-[1.1] text-white"
      >
        {{ tab.name }}
      </div>
    </div>
    <div class="font-noto-sans-tc text-txt-base">
      <div class="flex items-center justify-start rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
        <span class="text-[14px] font-bold leading-[23px] text-white">
          {{ tabs[activeTabIndex].name }}
        </span>
      </div>
      <div class="w-full min-w-[1400px] bg-white">
        <table class="table w-full">
          <thead class="bg-bw-100">
            <tr class="h-[25px] border-none font-noto-sans-tc text-[13px] text-txt-card-tit">
              <th class="w-[100px] px-2.5 text-center font-medium">
                {{ $t('personalInfo.playType') }}
              </th>
              <th class="w-[104px] px-2.5 text-center font-medium">
                {{ $t('personalInfo.announcementTime') }}
              </th>
              <th class="w-[100px] px-2.5 text-right font-roboto font-medium">
                {{ $t('personalInfo.maxBet') }}
              </th>
              <th class="w-[100px] px-2.5 text-right font-medium">
                {{ $t('personalInfo.minBet') }}
              </th>
              <th class="w-[100px] px-2.5 text-right font-medium">
                {{ $t('personalInfo.singleUpperLimit') }}
              </th>
              <th class="w-[100px] px-2.5 text-right font-medium">
                <span class="text-txt-attention">{{ $t('personalInfo.plateA') }}&nbsp;</span>
                {{ $t('personalInfo.rebate') }}
              </th>
              <th class="w-[100px] px-2.5 text-right font-medium">
                <span class="text-txt-attention">{{ $t('personalInfo.plateA') }}&nbsp;</span>
                {{ $t('personalInfo.odds') }}
              </th>
              <th class="w-[100px] px-2.5 text-right font-medium">
                {{ $t('personalInfo.rebate') }}
              </th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="row in mockData"
              :key="row.playId"
              class="border-[#ECECEC] font-roboto font-normal"
            >
              <td class="text-center font-noto-sans-tc font-bold text-txt-card-tit">
                {{ row.playId }}
              </td>
              <td class="text-center">{{ row.announcementTime }}</td>
              <td class="text-right font-medium">{{ row.upperLimit }}</td>
              <td class="text-right font-medium">{{ row.lowerLimit }}</td>
              <td class="text-right font-medium">{{ row.singleUpperLimit }}</td>
              <td class="text-right font-medium text-txt-link">{{ row.rebateA }}</td>
              <td class="text-right font-medium text-txt-link">{{ row.oddsA }}</td>
              <td class="text-right font-medium">{{ row.rebate }}</td>
              <td class="text-right"></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        class="flex min-h-[40px] items-center justify-start rounded-b-[20px] bg-[#363636] px-4 py-[8px]"
      ></div>
    </div>

    <!-- 無資料畫面 -->
    <div class="font-noto-sans-tc text-txt-base">
      <div class="flex items-center justify-start rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
        <span class="text-[14px] font-bold leading-[23px] text-white">
          {{ tabs[activeTabIndex].name }}
        </span>
      </div>
      <div class="w-full min-w-[1400px] bg-white">
        <table class="table w-full">
          <thead class="bg-bw-100">
            <tr class="h-[25px] border-none font-noto-sans-tc text-[13px] text-txt-card-tit">
              <th class="w-[100px] px-2.5 text-center font-medium">
                {{ $t('personalInfo.playType') }}
              </th>
              <th class="w-[104px] px-2.5 text-center font-medium">
                {{ $t('personalInfo.announcementTime') }}
              </th>
              <th class="w-[100px] px-2.5 text-right font-medium">
                {{ $t('personalInfo.maxBet') }}
              </th>
              <th class="w-[100px] px-2.5 text-right font-medium">
                {{ $t('personalInfo.minBet') }}
              </th>
              <th class="w-[100px] px-2.5 text-right font-medium">
                {{ $t('personalInfo.singleUpperLimit') }}
              </th>
              <th class="w-[100px] px-2.5 text-right font-medium">
                <span class="text-txt-attention">{{ $t('personalInfo.plateA') }} </span>
                &nbsp;{{ $t('personalInfo.rebate') }}
              </th>
              <th class="w-[100px] px-2.5 text-right font-medium">
                <span class="text-txt-attention">{{ $t('personalInfo.plateA') }}&nbsp; </span>
                {{ $t('personalInfo.odds') }}
              </th>
              <th class="w-[100px] px-2.5 text-right font-medium">
                {{ $t('personalInfo.rebate') }}
              </th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colspan="10" class="py-[15px]">
                <div class="flex items-center justify-center gap-2.5">
                  <img
                    src="@/assets/images/empty-order-icon.svg"
                    alt="no-data"
                    class="h-[40px] w-[40px]"
                  />
                  <div class="text-[12px] font-bold leading-[23px] text-txt-attention">
                    {{ $t('personalInfo.emptyOrders') }}
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        class="flex min-h-[40px] items-center justify-start rounded-b-[20px] bg-[#363636] px-4 py-[8px]"
      ></div>
    </div>
  </div>
  <ChangePasswordModal ref="changePasswordModalRef" />
</template>
