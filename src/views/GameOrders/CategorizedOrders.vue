<script setup lang="ts">
import dayjs from 'dayjs'

const currentDetail = defineModel<{
  date: string
  weekDay: number
  betAmount: number
  return: string
  result: string
} | null>('currentDetail', {
  type: Object,
  default: null,
})

const mockCategorizedItems = {
  thisWeek: [
    {
      id: 1,
      date: '2024-12-28',
      weekDay: 6,
      betAmount: 5,
      return: '0.00',
      result: '0.00',
    },
    {
      id: 2,
      date: '2024-12-27',
      weekDay: 5,
      betAmount: 5,
      return: '0.00',
      result: '0.00',
    },
    {
      id: 3,
      date: '2024-12-26',
      weekDay: 4,
      betAmount: 5,
      return: '0.00',
      result: '0.00',
    },
    {
      id: 4,
      date: '2024-12-25',
      weekDay: 3,
      betAmount: 5,
      return: '0.00',
      result: '0.00',
    },
    {
      id: 5,
      date: '2024-12-24',
      weekDay: 2,
      betAmount: 5,
      return: '0.00',
      result: '0.00',
    },
    {
      id: 6,
      date: '2024-12-23',
      weekDay: 1,
      betAmount: 5,
      return: '0.00',
      result: '0.00',
    },
  ],
  lastWeek: [
    {
      id: 3,
      date: '2024-12-22',
      weekDay: 7,
      betAmount: 6,
      return: '0.00',
      result: '0.00',
    },
    {
      id: 4,
      date: '2024-12-21',
      weekDay: 6,
      betAmount: 6,
      return: '0.00',
      result: '0.00',
    },
    {
      id: 5,
      date: '2024-12-20',
      weekDay: 5,
      betAmount: 6,
      return: '0.00',
      result: '0.00',
    },
    {
      id: 6,
      date: '2024-12-19',
      weekDay: 4,
      betAmount: 6,
      return: '0.00',
      result: '0.00',
    },
    {
      id: 7,
      date: '2024-12-18',
      weekDay: 3,
      betAmount: 6,
      return: '0.00',
      result: '0.00',
    },
    {
      id: 8,
      date: '2024-12-17',
      weekDay: 2,
      betAmount: 6,
      return: '0.00',
      result: '0.00',
    },
    {
      id: 9,
      date: '2024-12-16',
      weekDay: 1,
      betAmount: 6,
      return: '0.00',
      result: '0.00',
    },
  ],
}

const handleClickDetail = (id: number) => {
  currentDetail.value = mockCategorizedItems.thisWeek.find((item) => item.id === id) ?? null
}
</script>

<template>
  <div class="flex-col">
    <div class="bg-white p-0">
      <table v-if="!currentDetail" class="table table-sm w-[1400px]">
        <thead>
          <tr class="border-none bg-bw-100">
            <th>
              <!-- Order -->
            </th>
            <th class="text-left text-[13px] font-[500] text-txt-tit">
              {{ $t('gameOrders.date') }}
            </th>
            <th class="text-right text-[13px] font-[500] text-txt-tit">
              {{ $t('gameOrders.betAmount') }}
            </th>
            <th class="text-right text-[13px] font-[500] text-txt-tit">
              {{ $t('gameOrders.return') }}
            </th>
            <th class="text-right text-[13px] font-[500] text-txt-tit">
              {{ $t('gameOrders.result') }}
            </th>

            <th>
              <!-- navigation button -->
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(item, index) in mockCategorizedItems.thisWeek"
            :key="item.id"
            @click="handleClickDetail(item.id)"
            class="group cursor-pointer border-b border-[#ECECEC] bg-white hover:bg-txt-attention-lightest"
          >
            <td class="w-[45px] p-[10px] text-center text-[12px] text-txt-card-base">
              {{ index + 1 }}
            </td>
            <td class="w-[200px] p-[10px] text-left text-[12px] text-txt-card-base">
              {{ dayjs(item.date).format('MM-DD') }}
              {{ $t(`gameOrders.weekDay${item.weekDay}`) }}
            </td>
            <td
              class="w-[200px] p-[10px] text-right font-roboto text-[15px] font-[700] text-txt-card-tit"
            >
              {{ item.betAmount }}
            </td>
            <td
              class="text-txt-link w-[200px] p-[10px] text-right font-roboto text-[13px] underline"
            >
              {{ item.return }}
            </td>
            <td
              class="text-txt-link w-[200px] p-[10px] text-right font-roboto text-[13px] underline"
            >
              {{ item.result }}
            </td>
            <td class="text-right">
              <div class="flex w-full justify-end">
                <div
                  class="flex h-[16px] w-[16px] items-center justify-center rounded-full border border-[#838383] bg-[#838383] group-hover:border-[#3F78CE] group-hover:bg-[#3F78CE]"
                >
                  <img src="@/assets/images/arrow-detail.svg" alt="detail" />
                </div>
              </div>
            </td>
          </tr>
          <tr class="border-none bg-[#C9D5E7]">
            <td colspan="2" class="text-right text-[15px] font-[700] text-bw-800">
              {{ $t('gameOrders.thisWeek') }}
            </td>
            <td
              class="px-[10px] py-[8px] text-right font-roboto text-[15px] font-[700] text-txt-tit"
            >
              {{ mockCategorizedItems.thisWeek.reduce((acc, curr) => acc + curr.betAmount, 0) }}
            </td>
            <td class="text-txt-link px-[10px] py-[8px] text-right font-roboto text-[13px]">
              {{
                mockCategorizedItems.thisWeek
                  .reduce((acc, curr) => acc + Number(curr.return), 0)
                  .toFixed(2)
              }}
            </td>
            <td class="text-txt-link px-[10px] py-[8px] text-right font-roboto text-[13px]">
              {{
                mockCategorizedItems.thisWeek
                  .reduce((acc, curr) => acc + Number(curr.result), 0)
                  .toFixed(2)
              }}
            </td>
            <td></td>
          </tr>
          <tr
            v-for="(item, index) in mockCategorizedItems.lastWeek"
            :key="item.id"
            @click="handleClickDetail(item.id)"
            class="group cursor-pointer border-b border-[#ECECEC] bg-white hover:bg-txt-attention-lightest"
          >
            <td class="w-[45px] p-[10px] text-center text-[12px] text-txt-card-base">
              {{ index + 1 }}
            </td>
            <td class="w-[200px] p-[10px] text-left text-[12px] text-txt-card-base">
              {{ dayjs(item.date).format('MM-DD') }}
              {{ $t(`gameOrders.weekDay${item.weekDay}`) }}
            </td>
            <td
              class="w-[200px] p-[10px] text-right font-roboto text-[15px] font-[700] text-txt-card-tit"
            >
              {{ item.betAmount }}
            </td>
            <td
              class="text-txt-link w-[200px] p-[10px] text-right font-roboto text-[13px] underline"
            >
              {{ item.return }}
            </td>
            <td
              class="text-txt-link w-[200px] p-[10px] text-right font-roboto text-[13px] underline"
            >
              {{ item.result }}
            </td>
            <td class="text-right">
              <div class="flex w-full justify-end">
                <div
                  class="flex h-[16px] w-[16px] items-center justify-center rounded-full border border-[#838383] bg-[#838383] group-hover:border-[#3F78CE] group-hover:bg-[#3F78CE]"
                >
                  <img src="@/assets/images/arrow-detail.svg" alt="detail" />
                </div>
              </div>
            </td>
          </tr>
          <tr class="border-none bg-[#C9D5E7]">
            <td colspan="2" class="text-right text-[15px] font-[700] text-bw-800">
              {{ $t('gameOrders.lastWeek') }}
            </td>
            <td
              class="px-[10px] py-[8px] text-right font-roboto text-[15px] font-[700] text-txt-tit"
            >
              {{ mockCategorizedItems.lastWeek.reduce((acc, curr) => acc + curr.betAmount, 0) }}
            </td>
            <td class="text-txt-link px-[10px] py-[8px] text-right font-roboto text-[13px]">
              {{
                mockCategorizedItems.lastWeek
                  .reduce((acc, curr) => acc + Number(curr.return), 0)
                  .toFixed(2)
              }}
            </td>
            <td class="text-txt-link px-[10px] py-[8px] text-right font-roboto text-[13px]">
              {{
                mockCategorizedItems.lastWeek
                  .reduce((acc, curr) => acc + Number(curr.result), 0)
                  .toFixed(2)
              }}
            </td>
            <td></td>
          </tr>
        </tbody>
      </table>
      <table v-else class="table table-sm w-[1400px]">
        <tbody>
          <tr>
            <td>This is order detail</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
