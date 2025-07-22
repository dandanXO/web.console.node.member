<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useGameStore } from '@/stores'
import { tailMultiples } from '@/utils/constants'
import { padLeadingZero } from '@/utils/numbers'

const gameStore = useGameStore()
const { qiuseSets } = storeToRefs(gameStore)
</script>

<template>
  <div class="px-3">
    <section class="mt-4 text-xs text-white">
      <div>
        <p>
          每期針對『香港六合彩』所開出之彩球號碼，每次開獎其搖獎相中同放置49顆球，號碼由1號～49號。
        </p>
        <p>以隨機抽取方式依序開出七個號碼，第一至六球為正碼，第七個所開出之號碼球稱之為特別號。</p>
      </div>
    </section>
    <!-- 玩法規則 -->
    <section class="mt-4">
      <h2 class="mb-3 text-center text-[15px] font-semibold text-[#FFEC87]">遊戲介紹</h2>
      <div class="flex flex-col gap-4 rounded-lg bg-[rgba(8,8,8,0.5)] p-4">
        <div>
          <div class="flex items-center gap-[5px] text-xs font-bold text-white">
            <span class="inline-block h-[7px] w-[7px] rounded-full bg-[#ffec87]"></span>
            <span>本金超過百元</span>
          </div>
          <div class="ml-3 mt-2 text-xs">
            <span class="font-normal text-[#fe314d]">以百元以上計算。</span>
          </div>
        </div>
        <div>
          <div class="flex items-center gap-[5px] text-xs font-bold text-white">
            <span class="inline-block h-[7px] w-[7px] rounded-full bg-[#ffec87]"></span>
            <span>下注撤單</span>
          </div>
          <div class="ml-3 mt-2 text-xs">
            <ul class="list-disc">
              <li class="flex items-center gap-1">
                <img src="@/assets/images/mobile/ico_rule.svg" alt="" class="mr-1" />
                <span class="font-normal text-[#fe314d]"> 關盤時間前 1 分鐘無法撤單。 </span>
              </li>
              <li class="flex items-center gap-1">
                <img src="@/assets/images/mobile/ico_rule.svg" alt="" class="mr-1" />
                <span class="font-normal text-[#fe314d]">下注時間過 3 分鐘無法撤單。</span>
              </li>
            </ul>
          </div>
        </div>
        <div>
          <div class="flex items-center gap-[5px] text-xs font-bold text-white">
            <span class="inline-block h-[7px] w-[7px] rounded-full bg-[#ffec87]"></span>
            <span>全車玩法(有封牌機制)</span>
          </div>
          <div class="ml-3 mt-2 text-xs">
            <div class="text-[#fe314d]">1車4800元，中獎金額28,500元。</div>
            <div class="text-[#C8C8C8]">下注金額：固定賠率 = 1：5.9375</div>
          </div>
        </div>
        <div>
          <div class="flex items-center gap-[5px] text-xs font-bold text-white">
            <span class="inline-block h-[7px] w-[7px] rounded-full bg-[#ffec87]"></span>
            <span>特碼玩法(有封牌機制)</span>
          </div>
          <div class="ml-3 mt-2 text-xs">
            <span class="font-normal text-[#C8C8C8]">依大盤賠率為準。</span>
            <span class="text-[#fe314d]">1支100元</span>
          </div>
        </div>
        <div>
          <div class="flex items-center gap-[5px] text-xs font-bold text-white">
            <span class="inline-block h-[7px] w-[7px] rounded-full bg-[#ffec87]"></span>
            <span>二、三星玩法(有封牌機制)</span>
          </div>
          <div class="ml-3 mt-2 text-xs">
            <span class="font-normal text-[#C8C8C8]"
              >本遊戲賠率 二星(57倍)、三星(570倍)，依大盤賠率為準。</span
            >
          </div>
        </div>
        <div>
          <div class="flex items-center gap-[5px] text-xs font-bold text-white">
            <span class="inline-block h-[7px] w-[7px] rounded-full bg-[#ffec87]"></span>
            <span>二星柱碰</span>
          </div>
          <div class="ml-3 mt-2 text-xs">
            <span class="font-normal text-[#fe314d]">最少有一柱超過一個號碼。</span>
            <div class="text-[#C8C8C8]">
              只選2柱時，任何一柱不足4個號碼，一律不算組數，以散單計算。<br />只選3柱時，任何一柱不足3個號碼，一律不算組數，以散單計算。<br />只選4柱時，其中3柱至少有2個號碼，否則一律不算組數，以散單計算。<br />5柱以上(含)時，其中3柱至少有2個號碼，否則一律不算組數，以散單計算。
            </div>
          </div>
        </div>
        <div>
          <div class="flex items-center gap-[5px] text-xs font-bold text-white">
            <span class="inline-block h-[7px] w-[7px] rounded-full bg-[#ffec87]"></span>
            <span>三星柱碰</span>
          </div>
          <div class="ml-3 mt-2 text-xs">
            <span class="font-normal text-[#fe314d]">最少有一柱超過一個號碼。</span>
            <div class="text-[#C8C8C8]">
              只選3柱時，任何一柱不足4個號碼，一律不算組數，以散單計算。<br />只選4柱時，其中3柱至少有3個號碼，否則一律不算組數，以散單計算。<br />5柱以上(含)時，其中3柱至少有2個號碼，否則一律不算組數，以散單計算。
            </div>
          </div>
        </div>
        <div>
          <div class="flex items-center gap-[5px] text-xs font-bold text-white">
            <span class="inline-block h-[7px] w-[7px] rounded-full bg-[#ffec87]"></span>
            <span>單碰</span>
          </div>
          <div class="ml-3 mt-2 text-xs">
            <span class="font-normal text-[#C8C8C8]">本金一律以</span>
            <span class="font-normal text-[#fe314d]">散單</span>
            <span class="font-normal text-[#C8C8C8]">計算。</span>
          </div>
        </div>
        <div>
          <div class="flex items-center gap-[5px] text-xs font-bold text-white">
            <span class="inline-block h-[7px] w-[7px] rounded-full bg-[#ffec87]"></span>
            <span>連柱碰</span>
          </div>
          <div class="ml-3 mt-2 text-xs">
            <div class="font-normal text-[#C8C8C8]">二星連碰再碰三星。</div>
            <div class="font-normal text-[#C8C8C8]">
              右邊畫面至少要4個號碼，不足4個號碼時，一律不算組數，以散單計算。
            </div>
          </div>
        </div>
        <div>
          <div class="flex items-center gap-[5px] text-xs font-bold text-white">
            <span class="inline-block h-[7px] w-[7px] rounded-full bg-[#ffec87]"></span>
            <span>一比四</span>
          </div>
          <div class="ml-3 mt-2 text-xs">
            <div class="font-normal text-[#C8C8C8]">價格一律相同。</div>
            <div class="font-normal text-[#C8C8C8]">
              <div>
                <span class="text-[#fe314d]">去除 </span>
                <span>號碼必須小於10個。</span>
              </div>
              <div>
                <span class="text-[#fe314d]">主支 </span>
                <span>號碼必須大於39個。</span>
              </div>
              <div>
                <span class="text-[#fe314d]">去除 </span>
                <span>下注金額不可大於</span>
                <span class="text-[#fe314d]"> 主支 </span>
                <span>下注金額的4倍。</span>
              </div>
              <div>
                <span class="text-[#fe314d]">主支 </span>
                <span class="text-[#fe314d]">去除 </span>
                <span>與</span>
                <span>必須一同輸入才可送出。</span>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div class="flex items-center gap-[5px] text-xs font-bold text-white">
            <span class="inline-block h-[7px] w-[7px] rounded-full bg-[#ffec87]"></span>
            <span>三星全車</span>
          </div>
          <div class="ml-3 mt-2 text-xs">
            <div class="font-normal text-[#C8C8C8]">
              選擇一個號碼作為全車代表號，與其他所有的號碼做三星組合下注。假設用15作為代表號碼，三星全車就是(15、01、02)~(15、48、49)的三星包牌。
            </div>
            <div class="font-normal text-white">注意：</div>
            <div class="font-normal text-[#C8C8C8]">
              <div class="flex items-center gap-1">
                <img src="@/assets/images/mobile/ico_rule.svg" alt="" class="mr-1" />
                <span>三星全車下注一筆單最少選擇5個號碼。</span>
              </div>
              <div class="flex items-center gap-1">
                <img src="@/assets/images/mobile/ico_rule.svg" alt="" class="mr-1" />
                <span>六合彩：每一個號碼的全車組合為1128組。</span>
              </div>
              <div class="flex items-center gap-1">
                <img src="@/assets/images/mobile/ico_rule.svg" alt="" class="mr-1" />
                <span>大樂透：每一個號碼的全車組合為1128組。</span>
              </div>
              <div class="flex items-center gap-1">
                <img src="@/assets/images/mobile/ico_rule.svg" alt="" class="mr-1" />
                <span>539：每一個號碼的全車組合為703組。</span>
              </div>
              <div class="flex items-center gap-1">
                <img src="@/assets/images/mobile/ico_rule.svg" alt="" class="mr-1" />
                <span>威力彩：每一個號碼的全車組合為666組。</span>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div class="flex items-center gap-[5px] text-xs font-bold text-white">
            <span class="inline-block h-[7px] w-[7px] rounded-full bg-[#ffec87]"></span>
            <span>台號(有封牌機制)</span>
          </div>
          <div class="ml-3 mt-2 text-xs">
            <div class="font-normal text-[#C8C8C8]">
              開獎號碼由小排到大，2個數字為一組取個位數，共5組即為台號。
            </div>
            <div class="text-white">如：</div>
            <div>
              <div class="text-[#C8C8C8]">
                <span>開球號牌從小排到大為01、04、16、22、32、34，台號為</span>
                <span class="text-[#fe314d]">14、46、62、22、24。</span>
              </div>
              <div class="grid grid-cols-2 gap-2 text-[#C8C8C8]">
                <div>第一組(01、04) - <span class="text-[#fe314d]">14</span></div>
                <div>第二組(04、16) - <span class="text-[#fe314d]">46</span></div>
                <div>第三組(16、22) - <span class="text-[#fe314d]">62</span></div>
                <div>第四組(22、32) - <span class="text-[#fe314d]">22</span></div>
                <div>第五組(32、34) - <span class="text-[#fe314d]">24</span></div>
              </div>
            </div>
            <br />
            <div class="text-[#C8C8C8]">
              若台號開球結果遇號碼重複，以雙倍獎金扣除一次下注金額計算。(最多兩倍)
            </div>
            <div class="text-white">如：</div>
            <div class="text-[#C8C8C8]">下注：台號78號1支(100元)，賠率8.5倍</div>
            <div class="text-[#C8C8C8]">
              開球號牌從小排到大為 07、18、21、28、47、48，台號為 78、81、18、87、78
            </div>
            <div class="text-[#C8C8C8]">
              <span>則中獎計算方式為</span>
              <span class="text-[#fe314d]">(100x8.5)x2=1700</span>
              <span>，再扣除一次下注金額</span>
              <span class="text-[#fe314d]">1700-100=1600</span>
            </div>
          </div>
        </div>
        <div>
          <div class="flex items-center gap-[5px] text-xs font-bold text-white">
            <span class="inline-block h-[7px] w-[7px] rounded-full bg-[#ffec87]"></span>
            <span>特尾三(有封牌機制)</span>
          </div>
          <div class="ml-3 mt-2 text-xs">
            <div class="font-normal text-[#C8C8C8]">第三組、第四組個位數數字，即為特尾三。</div>
            <div class="text-white">如：</div>
            <span class="text-[#C8C8C8]"
              ><span>台號為</span>
              <span>14、46、62、22、24</span>
              <span>，特尾三為</span>
              <span class="text-[#fe314d]">622</span>
              <span>。</span></span
            >
            <div class="text-[#C8C8C8]">第二組(46)-6 第三組(62)-2 第四組(22)-2</div>
            <br />
            <div class="text-[#C8C8C8]">
              ＊彩特尾三副獎：特尾三中獎號碼的前後各1個號碼，賠率為10倍。
            </div>
          </div>
        </div>
        <div>
          <div class="flex items-center gap-[5px] text-xs font-bold text-white">
            <span class="inline-block h-[7px] w-[7px] rounded-full bg-[#ffec87]"></span>
            <span>多選不中</span>
          </div>
          <div class="ml-3 mt-2 text-xs">
            <div class="font-normal text-[#C8C8C8]">
              所投注的每 5 或 6 或 7 或 8 或 9 或 10 或 11 或 12
              個號碼為一組合，若當期開獎的六個正碼和特碼的號碼都不在該下注組合的號碼內，即視為中獎；其餘情形視為不中獎。
            </div>
            <br />
            <div class="flex items-start font-normal text-[#C8C8C8]">
              <img src="@/assets/images/mobile/ico_rule.svg" alt="" class="mr-1" />
              <div>
                以五個號碼為一組為例，如：06、17、28、32、45為一組合，開獎的正碼號碼為02、05、11、20、25、31，特碼為36，沒有號碼落在該組合內則該組合為中獎；
              </div>
            </div>
            <br />
            <div class="flex items-start font-normal text-[#C8C8C8]">
              <img src="@/assets/images/mobile/ico_rule.svg" alt="" class="mr-1" />
              <div>
                如：開獎的正碼號碼為02、05、11、20、28、31，特碼為06，在該組合內出現一個或一個以上的號碼，則一律視為不中獎。
              </div>
            </div>
          </div>
        </div>
        <div>
          <div class="flex items-center gap-[5px] text-xs font-bold text-white">
            <span class="inline-block h-[7px] w-[7px] rounded-full bg-[#ffec87]"></span>
            <span>天碰</span>
          </div>
          <div class="ml-3 mt-2 text-xs">
            <div>
              <div class="flex gap-1 font-normal text-[#C8C8C8]">
                <span class="text-nowrap text-[#FFEC87]">天碰2</span>
                <span>|</span>
                <span>賠率240倍，2個號碼為一注，前一號為特別號，後一號為正碼1-6</span>
              </div>
            </div>
            <div class="mt-2">
              <div class="flex gap-1 font-normal text-[#C8C8C8]">
                <span class="text-nowrap text-[#FFEC87]">天碰3</span>
                <span>|</span>
                <span>賠率1800倍，3個號碼為一注，前一號為特別號，後二碼為正碼1-6。</span>
              </div>
            </div>
            <div class="mt-2">
              <div class="flex gap-1 font-normal text-[#C8C8C8]">
                <span class="text-nowrap text-[#FFEC87]">天碰4</span>
                <span>|</span>
                <span>賠率1800倍，4個號碼為一注，前一號為特別號，後三碼為正碼1-6。</span>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div class="flex items-center gap-[5px] text-xs font-bold text-white">
            <span class="inline-block h-[7px] w-[7px] rounded-full bg-[#ffec87]"></span>
            <span>四星(有封牌機制)</span>
          </div>
          <div class="ml-3 mt-2 text-xs">
            <div>
              <div class="font-normal text-[#C8C8C8]">
                <div class="text-[#FFEC87]">玩法</div>
                <div>
                  <span>四星玩法採調整</span>
                  <span class="text-[#fe314d]">賠率</span>
                  <span>。</span>
                </div>
                <div>未達指定組數，依照大盤調整賠率，有封牌機制。</div>
                <div>四星最少選擇4個號碼，至少1碰。</div>
              </div>
            </div>
            <div class="mt-2">
              <div class="flex gap-1 font-normal text-[#C8C8C8]">
                <span class="text-nowrap text-[#FFEC87]">單碰</span>
                <span>|</span>
                <span>單碰玩法不論打幾組，一律以當時大盤調整賠率為依據。</span>
              </div>
            </div>
            <div class="mt-2">
              <div class="flex gap-1 font-normal text-[#C8C8C8]">
                <span class="text-nowrap text-[#FFEC87]">連碰</span>
                <span>|</span>
                <span>最少4個號碼。可用直接點號或快速選項，消除號碼直接點掉即可。</span>
              </div>
            </div>
            <div class="mt-2">
              <div class="flex gap-1 font-normal text-[#C8C8C8]">
                <span class="text-nowrap text-[#FFEC87]">柱碰</span>
                <span>|</span>
                <span>
                  <span class="text-[#fe314d]">最少有一柱超過一個號碼。</span>
                  <span>
                    最少4柱。5柱以上(含)時，其中1柱至少有2個號碼，否則一律不算組數，以散單計算。
                  </span>
                </span>
              </div>
            </div>
            <div class="mt-2">
              <div class="flex gap-1 font-normal text-[#C8C8C8]">
                <span class="text-nowrap text-[#FFEC87]">雙星連碰柱</span>
                <span>|</span>
                <span>先選擇二星連碰號碼，再選柱碰號碼組成四星，柱碰號碼最少2柱。</span>
              </div>
            </div>
            <div class="mt-2">
              <div class="flex gap-1 font-normal text-[#C8C8C8]">
                <span class="text-nowrap text-[#FFEC87]">三星連碰柱</span>
                <span>|</span>
                <span>先選擇三星連碰號碼，再選柱碰號碼組成四星。</span>
              </div>
            </div>
            <div class="mt-2">
              <div class="flex gap-1 font-normal text-[#C8C8C8]">
                <span class="text-nowrap text-[#FFEC87]">雙連碰</span>
                <span>|</span>
                <span>選擇兩組二星連碰號碼組成四星。</span>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div class="flex items-center gap-[5px] text-xs font-bold text-white">
            <span class="inline-block h-[7px] w-[7px] rounded-full bg-[#ffec87]"></span>
            <span>五星(有封牌機制)</span>
          </div>
          <div class="ml-3 mt-2 text-xs">
            <div>
              <div class="font-normal text-[#C8C8C8]">
                <span class="text-[#FFEC87]">玩法</span>
                <div>
                  <span>五星玩法採調整</span>
                  <span class="text-[#fe314d]">賠率</span>
                  <span>。</span>
                </div>
                <div>未達指定組數，依照大盤調整賠率，有封牌機制。</div>
                <div>五星最少選擇5個號碼，至少1碰。</div>
              </div>
            </div>
            <div class="mt-2">
              <div class="flex gap-1 font-normal text-[#C8C8C8]">
                <span class="text-nowrap text-[#FFEC87]">單碰</span>
                <span>|</span>
                <span>單碰玩法不論打幾組，一律以當時大盤調整賠率為依據。</span>
              </div>
            </div>
            <div class="mt-2">
              <div class="flex gap-1 font-normal text-[#C8C8C8]">
                <span class="text-nowrap text-[#FFEC87]">連碰</span>
                <span>|</span>
                <span>最少5個號碼。可用直接點號或快速選項，消除號碼直接點掉即可。</span>
              </div>
            </div>
            <div class="mt-2">
              <div class="flex gap-1 font-normal text-[#C8C8C8]">
                <span class="text-nowrap text-[#FFEC87]">柱碰</span>
                <span>|</span>
                <span class="text-[#fe314d]">最少有一柱超過一個號碼。</span>
                <span>最少5柱。</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <!-- 賠率表 -->
    <section class="mt-5">
      <h2 class="mb-2 text-center text-lg text-[#FFEC87]">賠率表</h2>
      <div class="mb-2 text-center text-xs font-bold text-white">
        以下為基本賠率，盤中下單時一律以當時大盤調整賠率為依據
      </div>

      <!-- 六合台號賠率表 -->
      <div class="mt-5 overflow-hidden rounded-lg">
        <div class="bg-[rgba(8,8,8,0.50)] py-2 text-center text-xs font-bold text-white">
          六合台號賠率表
        </div>
        <div class="overflow-x-auto">
          <table
            class="min-w-full rounded-lg border border-[#2e2e2e] bg-black/50 text-center text-[11px]"
          >
            <thead>
              <tr class="bg-[rgba(144,144,144,0.22)] text-[#fff5c3]">
                <th class="px-2 py-1">號碼</th>
                <th class="px-2 py-1">0</th>
                <th class="px-2 py-1">1</th>
                <th class="px-2 py-1">2</th>
                <th class="px-2 py-1">3</th>
                <th class="px-2 py-1">4</th>
                <th class="px-2 py-1">5</th>
                <th class="px-2 py-1">6</th>
                <th class="px-2 py-1">7</th>
                <th class="px-2 py-1">8</th>
                <th class="px-2 py-1">9</th>
              </tr>
            </thead>
            <tbody>
              <tr class="border-b border-[#2e2e2e]" v-for="n in 10" :key="n - 1">
                <td class="bg-[rgba(255, 255, 255, 0.05)] px-2 py-1 text-[#fff5c3]">
                  {{ n - 1 }}X
                </td>
                <td class="bg-[rgba(8,8,8,0.50)] px-2 py-1 text-white">35</td>
                <td class="bg-[rgba(8,8,8,0.50)] px-2 py-1 text-white">10</td>
                <td class="bg-[rgba(8,8,8,0.50)] px-2 py-1 text-white">11</td>
                <td class="bg-[rgba(8,8,8,0.50)] px-2 py-1 text-white">13</td>
                <td class="bg-[rgba(8,8,8,0.50)] px-2 py-1 text-white">14</td>
                <td class="bg-[rgba(8,8,8,0.50)] px-2 py-1 text-white">16</td>
                <td class="bg-[rgba(8,8,8,0.50)] px-2 py-1 text-white">18</td>
                <td class="bg-[rgba(8,8,8,0.50)] px-2 py-1 text-white">20</td>
                <td class="bg-[rgba(8,8,8,0.50)] px-2 py-1 text-white">22</td>
                <td class="bg-[rgba(8,8,8,0.50)] px-2 py-1 text-white">25</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- 特尾三倍數表 -->
    <section class="mt-5 overflow-hidden rounded-lg">
      <div class="bg-[rgba(8,8,8,0.50)] py-2 text-center text-xs font-bold text-white">
        特尾三倍數表
      </div>
      <div
        class="min-w-full rounded-lg border border-[#2e2e2e] bg-black/50 text-center text-[11px]"
      >
        <div class="bg-[rgba(144,144,144,0.22)] px-2 py-1 text-[#fff5c3]">
          <div class="grid grid-cols-2">
            <div>線數</div>
            <div>倍數</div>
          </div>
        </div>
        <div class="grid w-full grid-flow-col grid-cols-4 grid-rows-5">
          <div
            class="flex border-b border-[#2e2e2e]"
            v-for="(item, index) in tailMultiples"
            :key="index"
          >
            <div
              class="bg-[rgba(255, 255, 255, 0.05)] flex w-[48px] items-center justify-center py-1 text-[#fff5c3]"
            >
              {{ item.number }}線
            </div>
            <div
              class="flex flex-1 items-center justify-center bg-[rgba(8,8,8,0.50)] py-1 text-white"
            >
              {{ item.multiple }}倍
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 快選說明 -->
    <section class="mt-4">
      <h2 class="mb-3 text-center text-lg font-semibold text-[#FFEC87]">快選說明</h2>

      <div class="overflow-hidden rounded-lg">
        <div class="bg-[rgba(8,8,8,0.50)] py-2 text-center text-xs font-bold text-white">波段</div>
        <div class="min-w-full border border-[#2e2e2e] bg-black/50 text-center text-xs">
          <div class="w-full">
            <div class="flex border-b border-[#2e2e2e]">
              <div class="w-[52px] bg-[#fe314d] px-2 py-1 text-white">紅</div>
              <div class="flex-1 bg-[rgba(8,8,8,0.50)] px-2 py-1">
                <div class="flex flex-wrap gap-2">
                  <div
                    v-for="redBall in qiuseSets.red"
                    :key="redBall"
                    class="flex h-5 w-5 items-center justify-center rounded-full bg-[#fe314d] text-sm font-semibold text-white"
                  >
                    {{ padLeadingZero(redBall, 2) }}
                  </div>
                </div>
              </div>
            </div>
            <div class="flex border-b border-[#2e2e2e]">
              <div class="w-[52px] bg-[#1e90ff] px-2 py-1 text-white">藍</div>
              <div class="flex-1 bg-[rgba(8,8,8,0.50)] px-2 py-1">
                <div class="flex flex-wrap gap-2">
                  <div
                    v-for="blueBall in qiuseSets.blue"
                    :key="blueBall"
                    class="flex h-5 w-5 items-center justify-center rounded-full bg-[#1e90ff] text-sm font-semibold text-white"
                  >
                    {{ padLeadingZero(blueBall, 2) }}
                  </div>
                </div>
              </div>
            </div>
            <div class="flex border-b border-[#2e2e2e]">
              <div class="w-[52px] bg-[#3EA887] px-2 py-1 text-white">綠</div>
              <div class="flex-1 bg-[rgba(8,8,8,0.50)] px-2 py-1">
                <div class="flex flex-wrap gap-2">
                  <div
                    v-for="greenBall in qiuseSets.green"
                    :key="greenBall"
                    class="flex h-5 w-5 items-center justify-center rounded-full bg-[#3EA887] text-sm font-semibold text-white"
                  >
                    {{ padLeadingZero(greenBall, 2) }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="my-4 overflow-hidden rounded-lg">
        <div class="bg-[rgba(8,8,8,0.50)] py-2 text-center text-xs font-bold text-white">尾數</div>
        <div
          class="grid grid-cols-10 grid-rows-[28px,repeat(5,48px)] border-[#2e2e2e] bg-[rgba(8,8,8,0.50)]"
        >
          <div
            v-for="num in 10"
            :key="num"
            class="grid h-6 place-items-center border-b-2 border-t-2 border-[#2e2e2e] text-[13px] text-[#fff5c3]"
          >
            {{ num - 1 }}
          </div>
          <div class="border-b-2 border-[#2e2e2e]"></div>
          <div
            v-for="num in 49"
            :key="num"
            class="grid place-items-center border-b-2 border-[#2e2e2e]"
          >
            <div
              :class="[
                'grid h-5 w-5 place-items-center rounded-full text-sm font-semibold text-white',
                {
                  'bg-[#fe314d]': qiuseSets.red.has(num),
                  'bg-[#1e90ff]': qiuseSets.blue.has(num),
                  'bg-[#3EA887]': qiuseSets.green.has(num),
                },
              ]"
            >
              {{ padLeadingZero(num, 2) }}
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
