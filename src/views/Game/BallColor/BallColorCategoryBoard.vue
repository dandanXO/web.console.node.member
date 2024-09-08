<script setup lang="ts">
import BallColorTypeList from './BallColorTypeList.vue'
const colorCategories = {
  blue: {
    all: [
      '03',
      '04',
      '09',
      '10',
      '14',
      '15',
      '20',
      '25',
      '26',
      '31',
      '36',
      '37',
      '41',
      '42',
      '47',
      '48',
    ],
    bigSmall: {
      big: ['25', '26', '31', '36', '37', '41', '42', '47', '48'],
      small: ['03', '04', '09', '10', '14', '15', '20'],
    },
    oddEven: {
      odd: ['03', '09', '15', '25', '31', '37', '41', '47'],
      even: ['04', '10', '14', '20', '26', '36', '42', '48'],
    },
    multiple: {
      bigOdd: ['25', '31', '37', '41', '47'],
      bigEven: ['26', '36', '42', '48'],
      smallOdd: ['03', '09', '15'],
      smallEven: ['04', '10', '14', '20'],
    },
  },
  red: {
    all: [
      '01',
      '02',
      '07',
      '08',
      '12',
      '13',
      '18',
      '19',
      '23',
      '24',
      '29',
      '30',
      '34',
      '35',
      '40',
      '45',
      '46',
    ],
    bigSmall: {
      big: ['29', '30', '34', '35', '40', '45', '46'],
      small: ['01', '02', '07', '08', '12', '13', '18', '19', '23', '24'],
    },
    oddEven: {
      odd: ['01', '07', '13', '19', '23', '29', '35', '45'],
      even: ['02', '08', '12', '18', '24', '30', '34', '40', '46'],
    },
    multiple: {
      bigOdd: ['29', '35', '45'],
      bigEven: ['30', '34', '40', '46'],
      smallOdd: ['01', '07', '13', '19', '23'],
      smallEven: ['02', '08', '12', '18', '24'],
    },
  },

  green: {
    all: [
      '05',
      '06',
      '11',
      '16',
      '17',
      '21',
      '22',
      '27',
      '28',
      '32',
      '33',
      '38',
      '39',
      '43',
      '44',
      '49',
    ],
    bigSmall: {
      big: ['27', '28', '32', '33', '38', '39', '43', '44', '49'],
      small: ['05', '06', '11', '16', '17', '21', '22'],
    },
    oddEven: {
      odd: ['05', '11', '17', '21', '27', '33', '39', '43', '49'],
      even: ['06', '16', '22', '28', '32', '38', '44'],
    },
    multiple: {
      bigOdd: ['27', '33', '39', '43', '49'],
      bigEven: ['28', '32', '38', '44'],
      smallOdd: ['05', '11', '17', '21'],
      smallEven: ['06', '16', '22'],
    },
  },
}
</script>
<template>
  <div class="font-noto-sans-tc text-txt-base">
    <div class="flex items-center justify-start rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
      <span class="text-[14px] font-[700] leading-[23px] text-white">
        {{ $t('ballColor.betTypeTitle') }}
      </span>
    </div>
    <div class="overflow-hidden rounded-b-[20px] bg-bw-100 shadow-md">
      <div class="base max-h-[605px] overflow-y-auto bg-white p-4">
        <div class="space-y-4">
          <div v-for="(color, colorKey) in colorCategories" :key="colorKey">
            <h2 class="mb-2 font-bold" :class="`text-wave-${colorKey}`">
              {{ $t(`ballColor.${colorKey}`) }}
            </h2>
            <div class="mb-8 grid grid-cols-8 gap-2">
              <div
                v-for="ball in color.all"
                :key="ball"
                :class="`bg-wave-${colorKey}`"
                class="flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold text-white"
              >
                {{ ball }}
              </div>
            </div>
          </div>

          <BallColorTypeList :colorCategories="colorCategories" :betType="'bigSmall'" />
          <BallColorTypeList :colorCategories="colorCategories" :betType="'oddEven'" />
          <BallColorTypeList :colorCategories="colorCategories" :betType="'multiple'" />
        </div>
      </div>

      <!-- 按钮 -->
      <div class="flex items-center justify-center bg-bw-100 p-2">
        <button
          class="tex-white mr-2 rounded-full bg-bw-300 px-4 py-1 text-sm font-bold text-white"
        >
          取消
        </button>
        <button class="rounded-full bg-main-700 px-4 py-1 text-sm font-bold text-white">
          送出注單
        </button>
      </div>
    </div>
  </div>
</template>
