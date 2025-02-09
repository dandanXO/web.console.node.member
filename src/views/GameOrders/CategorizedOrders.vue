<script setup lang="ts">
import { ref } from 'vue'
import dayjs from 'dayjs'

const displayingId = ref<string | null>(null)

type CategorizedItem = {
  id: number
  date: string
  weekDay: number
  betAmount: number
  return: string
  result: string
  orders: {
    gameId: string
    span_code: string
    created_at: string
    status: number
    id: string
    play_id: string
    numbers: string[]
    bet_amount: number
    balance_after_bet: number
    potential_win: number
    return: string
    refund_amount: string
    return_amount: string
    result: string
    slips: {
      id: string
      play_id: string
      data: string
      amount: string
      retain_rate: string
      retain_amount: string
      rebete_amount: string
      rebete_rate: string
      reward_amount: string
      reward_rate: string
      refund_amount: string
      result: string
      created_at: string
      status: number
      created_by: {
        id: string
        username: string
        name: string
      }
    }[]
  }[]
}

const currentDetail = defineModel<CategorizedItem | null>('currentDetail', {
  type: Object,
  default: null,
})

const mockCategorizedItems: {
  thisWeek: CategorizedItem[]
  lastWeek: CategorizedItem[]
} = {
  thisWeek: [
    {
      id: 1,
      date: '2024-12-28',
      weekDay: 6,
      betAmount: 35,
      return: '12.50',
      result: '-22.50',
      orders: [
        {
          gameId: 'LOTTOSIX',
          span_code: 'A12345',
          created_at: '2024-12-28 12:00:00',
          status: 1,
          id: '8263472890904385029',
          play_id: 'QUANCHE',
          numbers: ['01', '02', '03', '04', '05', '06'],
          bet_amount: 20,
          balance_after_bet: 980,
          potential_win: 100,
          return: '7.50',
          result: '-12.50',
          refund_amount: '0',
          return_amount: '7.50',
          slips: [
            {
              id: '4342652465330520064',
              play_id: 'QUANCHE',
              data: '{"data":{"number":"01,02,03,04,05,06","amount":"20"}}',
              amount: '20',
              retain_rate: '100',
              retain_amount: '20',
              rebete_amount: '0',
              rebete_rate: '0',
              reward_amount: '7.50',
              reward_rate: '5.6525',
              refund_amount: '0',
              result: '7.50',
              status: 1,
              created_at: '2024-12-28T12:00:00',
              created_by: {
                id: '0000000000011111111',
                username: 'member-11-111111',
                name: '現金會員 11-111111',
              },
            },
            {
              id: '4342652465330520065',
              play_id: 'QUANCHE',
              data: '{"data":{"number":"01,02,03,04,05,06","amount":"20"}}',
              amount: '20',
              retain_rate: '100',
              retain_amount: '20',
              rebete_amount: '0',
              rebete_rate: '0',
              reward_amount: '7.50',
              reward_rate: '5.6525',
              refund_amount: '0',
              result: '7.50',
              status: 1,
              created_at: '2024-12-28T12:32:00',
              created_by: {
                id: '0000000000011111111',
                username: 'member-11-111111',
                name: '現金會員 11-111111',
              },
            },
          ],
        },
        {
          gameId: 'LOTTOSIX',
          span_code: 'B54321',
          created_at: '2024-12-28 15:30:00',
          status: 1,
          id: '8263472890904385030',
          play_id: 'TEMA',
          numbers: ['25'],
          bet_amount: 15,
          balance_after_bet: 965,
          potential_win: 28,
          return: '5.00',
          result: '-10.00',
          refund_amount: '0',
          return_amount: '5.00',
          slips: [
            {
              id: '4342652465330520065',
              play_id: 'TEMA',
              data: '{"data":{"number":"25","amount":"15"}}',
              amount: '15',
              retain_rate: '100',
              retain_amount: '15',
              rebete_amount: '0',
              rebete_rate: '0',
              reward_amount: '5.00',
              reward_rate: '1.95',
              refund_amount: '0',
              result: '5.00',
              status: 1,
              created_at: '2024-12-28T15:30:00',
              created_by: {
                id: '0000000000011111111',
                username: 'member-11-111111',
                name: '現金會員 11-111111',
              },
            },
          ],
        },
      ],
    },
    {
      id: 2,
      date: '2024-12-27',
      weekDay: 5,
      betAmount: 50,
      return: '95.00',
      result: '45.00',
      orders: [
        {
          gameId: 'LOTTOSIX',
          span_code: 'B54322',
          created_at: '2024-12-27 14:00:00',
          status: 1,
          id: '8263472890904385031',
          play_id: 'ZHENGMA',
          numbers: ['33'],
          bet_amount: 50,
          balance_after_bet: 915,
          potential_win: 95,
          return: '95.00',
          result: '45.00',
          refund_amount: '0',
          return_amount: '95.00',
          slips: [
            {
              id: '4342652465330520066',
              play_id: 'ZHENGMA',
              data: '{"data":{"number":"33","amount":"50"}}',
              amount: '50',
              retain_rate: '100',
              retain_amount: '50',
              rebete_amount: '0',
              rebete_rate: '0',
              reward_amount: '95.00',
              reward_rate: '1.90',
              refund_amount: '0',
              result: '95.00',
              status: 1,
              created_at: '2024-12-27T14:00:00',
              created_by: {
                id: '0000000000011111111',
                username: 'member-11-111111',
                name: '現金會員 11-111111',
              },
            },
          ],
        },
      ],
    },
  ],
  lastWeek: [
    {
      id: 3,
      date: '2024-12-22',
      weekDay: 7,
      betAmount: 100,
      return: '180.00',
      result: '80.00',
      orders: [
        {
          gameId: 'LOTTOSIX',
          span_code: 'A12346',
          created_at: '2024-12-22 10:00:00',
          status: 1,
          id: '8263472890904385032',
          play_id: 'TAIHAO',
          numbers: ['11'],
          bet_amount: 100,
          balance_after_bet: 815,
          potential_win: 500,
          return: '180.00',
          result: '80.00',
          refund_amount: '0',
          return_amount: '180.00',
          slips: [
            {
              id: '4342652465330520067',
              play_id: 'TAIHAO',
              data: '{"data":{"number":"11","amount":"100"}}',
              amount: '100',
              retain_rate: '100',
              retain_amount: '100',
              rebete_amount: '0',
              rebete_rate: '0',
              reward_amount: '180.00',
              reward_rate: '5.6525',
              refund_amount: '0',
              result: '180.00',
              status: 1,
              created_at: '2024-12-22T10:00:00',
              created_by: {
                id: '0000000000011111111',
                username: 'member-11-111111',
                name: '現金會員 11-111111',
              },
            },
          ],
        },
      ],
    },
  ],
}

const handleClickDetail = (id: number) => {
  currentDetail.value = mockCategorizedItems.thisWeek.find((item) => item.id === id) ?? null
}

const handleClickOrder = (id: string) => {
  if (displayingId.value === id) {
    displayingId.value = null
  } else {
    displayingId.value = id
  }
}
</script>

<template>
  <div class="flex-col font-noto-sans-tc">
    <div class="bg-white p-0">
      <table v-if="!currentDetail" class="table table-sm w-[1400px]">
        <thead>
          <tr class="border-none bg-bw-100">
            <th>
              <!-- Order -->
            </th>
            <th class="text-left text-[13px] font-[500] text-txt-tit">
              {{ $t('gameOrders.accountingDate') }}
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
            class="group cursor-pointer border-none bg-white hover:bg-txt-attention-lightest"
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
              class="w-[200px] p-[10px] text-right font-roboto text-[13px] text-txt-link underline"
            >
              {{ item.return }}
            </td>
            <td
              class="w-[200px] p-[10px] text-right font-roboto text-[13px] text-txt-link underline"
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
            <td class="px-[10px] py-[8px] text-right font-roboto text-[13px] text-txt-link">
              {{
                mockCategorizedItems.thisWeek
                  .reduce((acc, curr) => acc + Number(curr.return), 0)
                  .toFixed(2)
              }}
            </td>
            <td class="px-[10px] py-[8px] text-right font-roboto text-[13px] text-txt-link">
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
              class="w-[200px] p-[10px] text-right font-roboto text-[13px] text-txt-link underline"
            >
              {{ item.return }}
            </td>
            <td
              class="w-[200px] p-[10px] text-right font-roboto text-[13px] text-txt-link underline"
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
            <td class="px-[10px] py-[8px] text-right font-roboto text-[13px] text-txt-link">
              {{
                mockCategorizedItems.lastWeek
                  .reduce((acc, curr) => acc + Number(curr.return), 0)
                  .toFixed(2)
              }}
            </td>
            <td class="px-[10px] py-[8px] text-right font-roboto text-[13px] text-txt-link">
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
        <thead>
          <tr class="border-none bg-bw-100">
            <th></th>
            <th class="text-left text-[13px] font-[500] text-txt-tit">
              {{ $t('gameOrders.betInfo') }}
            </th>
            <th class="text-left text-[13px] font-[500] text-txt-tit">
              {{ $t('gameOrders.betContent') }}
            </th>
            <th class="text-right text-[13px] font-[500] text-txt-tit">
              {{ $t('gameOrders.betAmount') }}
            </th>
            <th class="text-right text-[13px] font-[500] text-txt-tit">
              {{ $t('gameOrders.balanceAfterBet') }}
            </th>
            <th class="text-right text-[13px] font-[500] text-txt-tit">
              {{ $t('gameOrders.potentialWin') }}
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
          <template v-for="order in currentDetail?.orders" :key="order.id">
            <tr @click="handleClickOrder(order.id)" class="cursor-pointer border-none bg-[#C9D5E7]">
              <td class="w-[45px] text-right">
                <div class="flex w-full justify-end">
                  <div
                    class="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-wave-blue"
                  >
                    <img
                      src="@/assets/images/arrow-down-icon.svg"
                      class="h-[14px] w-[14px] transition-transform duration-300"
                      :class="{ 'rotate-180': displayingId === order.id }"
                      alt="detail"
                    />
                  </div>
                </div>
              </td>
              <td class="text-left text-[13px] font-[700] text-bw-800">
                {{ $t(`games.${order.gameId}`) }}
              </td>
              <td class="text-right"></td>
              <td class="text-right font-roboto font-[700] text-bw-800">{{ order.bet_amount }}</td>
              <td class="text-right font-roboto">{{ order.balance_after_bet }}</td>
              <td class="text-right font-roboto">{{ order.potential_win }}</td>
              <td class="text-right font-roboto text-txt-link">{{ order.refund_amount }}</td>
              <td class="text-right font-roboto text-txt-link">{{ order.result }}</td>
              <td class="text-right font-roboto">{{ order.return_amount }}</td>
            </tr>
            <template v-if="displayingId === order.id">
              <tr class="h-[40px] border-none bg-bw-100">
                <td></td>
                <td class="text-left text-[13px] font-[700] text-bw-800">
                  {{ order.span_code }} {{ $t('gameOrders.period') }}
                </td>
                <td calass="text-right"></td>
                <td class="text-right font-roboto font-[700] text-bw-800">
                  {{ order.bet_amount }}
                </td>
                <td class="text-right font-roboto"></td>
                <td class="text-right font-roboto"></td>
                <td class="text-right font-roboto text-txt-link">{{ order.refund_amount }}</td>
                <td class="text-right font-roboto text-txt-link">{{ order.result }}</td>
                <td></td>
              </tr>
              <tr
                v-for="(slip, index) in order.slips"
                :key="slip.id"
                class="text-card-base h-[102px] border-b border-[#ECECEC]"
              >
                <td class="text-center">
                  {{ index + 1 }}
                </td>
                <td>
                  <div class="flex flex-col text-[13px]">
                    <div>
                      {{ $t('gameOrders.bet') }}：
                      {{ dayjs(slip.created_at).format('MM-DD HH:mm:ss') }}
                    </div>
                    <div>
                      {{ $t('gameOrders.payout') }}：
                      <span class="text-txt-attention">
                        {{
                          order.status === 1 ? $t('gameOrders.unsettled') : $t('gameOrders.settled')
                        }}
                      </span>
                    </div>
                    <div>{{ $t('gameOrders.orderNumber') }}：{{ slip.id }}</div>
                  </div>
                </td>
                <td>
                  <div class="flex h-full flex-col justify-between text-[13px]">
                    <div class="text-card-tit font-[700]">
                      {{ $t(`games.${order.gameId}`) }}
                      {{ order.span_code }} {{ $t('gameOrders.period') }}
                    </div>
                    <div class="font-[500] text-txt-card-base">
                      {{ $t(`play.${order.play_id}`) }}
                    </div>
                    <div class="font-[500] text-[#3F78CE]">
                      {{ order.numbers.join(', ') }}
                    </div>

                    <div class="mt-[24px] flex w-[64px] items-center justify-between">
                      <div class="text-[#166EC0]">
                        {{ $t('gameOrders.total') }}
                        1
                        {{ $t('gameOrders.bets') }}
                      </div>
                      <div class="text-txt-attention">${{ slip.amount }}</div>
                    </div>
                  </div>
                </td>

                <td class="text-right font-roboto text-[15px] font-[700] text-txt-card-tit">
                  {{ slip.amount }}
                </td>
                <td class="text-right font-roboto text-txt-card-tit">
                  {{ slip.retain_amount }}
                </td>
                <td class="text-right font-roboto text-txt-card-tit">
                  {{ slip.reward_amount }}
                </td>
                <td class="text-right font-roboto text-txt-card-tit">
                  {{ slip.refund_amount }}
                </td>
                <td class="text-right font-roboto text-txt-card-tit">
                  {{ slip.result }}
                </td>
                <td class="text-right">
                  <div class="flex w-full justify-end">
                    <img
                      class="h-[18px] w-[18px]"
                      src="@/assets/images/delete-bet-icon.svg"
                      alt="Delete"
                    />
                  </div>
                </td>
              </tr>
            </template>
          </template>
        </tbody>
      </table>
    </div>
  </div>
</template>
