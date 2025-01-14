<script setup lang="ts">
const introTableCol1Style = [
  'relative flex h-full items-center border-b-2 border-b-white bg-bw-100 px-4 py-2 text-[13px] font-medium text-txt-card-tit',
  "after:relative after:-right-[5px] after:mx-0.5 after:block after:h-full after:w-[1px] after:bg-bw-100  after:content-['']",
]

const oddsHeads = ['號碼', 0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
const lotteryOdds = [
  ['0X', 35, 10, 11, 13, 14, 16, 18, 20, 22, 25],
  ['1X', 24, 27, 9, 9, 10, 11, 13, 14, 16, 18],
  ['2X', 35, 10, 11, 13, 14, 16, 18, 20, 22, 25],
  ['3X', 35, 10, 11, 13, 14, 16, 18, 20, 22, 25],
  ['4X', 35, 10, 11, 13, 14, 16, 18, 20, 22, 25],
  ['5X', 35, 10, 11, 13, 14, 16, 18, 20, 22, 25],
  ['6X', 35, 10, 11, 13, 14, 16, 18, 20, 22, 25],
  ['7X', 35, 10, 11, 13, 14, 16, 18, 20, 22, 25],
  ['8X', 35, 10, 11, 13, 14, 16, 18, 20, 22, 25],
  ['9X', 35, 10, 11, 13, 14, 16, 18, 20, 22, 25],
]

const redBalls = [1, 2, 7, 8, 12, 13, 18, 19, 23, 24, 29, 30, 34, 35, 40, 45, 46]
const blueBalls = [3, 4, 9, 10, 14, 15, 20, 25, 26, 31, 36, 37, 41, 42, 47, 48]
const greenBalls = [5, 6, 11, 16, 17, 21, 22, 27, 28, 32, 33, 38, 39, 43, 44, 49]

function padToTwoDigits(num: number) {
  return num.toString().padStart(2, '0')
}
</script>

<template>
  <div>
    <div class="bg-bw-100 p-4 text-txt-card-tit">
      <p>
        每期針對『香港六合彩』所開出之彩球號碼，每次開獎其搖獎相中同放置49顆球，號碼由1號～49號。
      </p>
      <p>以隨機抽取方式依序開出七個號碼，第一至六球為正碼，第七個所開出之號碼球稱之為特別號。</p>
    </div>
    <div class="bg-white">
      <div class="mx-auto max-w-[900px] p-6 font-medium">
        <div class="rounded bg-txt-card-tit p-4 text-white">
          <h2 class="text-lg font-bold">遊戲介紹</h2>
        </div>
        <div class="rounded-b border-r-2 border-bw-100 bg-white">
          <div class="grid grid-cols-[150px_2px_1fr] items-center text-sm">
            <div :class="introTableCol1Style">本金超過百元</div>
            <div class="mx-[2px] h-full w-0.5 bg-bw-100"></div>
            <div class="mx-1 h-full border-b-2 border-bw-100 px-4 py-2 text-txt-attention">
              以百元以上計算。
            </div>

            <div :class="introTableCol1Style">下注撤單</div>
            <div class="mx-[2px] h-full w-0.5 bg-bw-100"></div>
            <div class="mx-1 h-full border-b-2 border-bw-100 px-4 py-2 text-txt-attention">
              <div>✦ 關盤時間前 1 分鐘無法撤單。</div>
              <div>✦ 下注時間過 3 分鐘無法撤單。</div>
            </div>

            <div :class="introTableCol1Style">全車玩法<br />（有封牌機制）</div>
            <div class="mx-[2px] h-full w-0.5 bg-bw-100"></div>
            <div class="mx-1 h-full border-b-2 border-bw-100 px-4 py-2">
              <div class="text-txt-attention">1車4800元，中獎金額28,500元。</div>
              <div class="text-txt-card-base">下注金額：固定賠率 = 1 : 5.9375</div>
            </div>

            <div :class="introTableCol1Style">
              特碼玩法<br />
              (有封牌機制)
            </div>
            <div class="mx-[2px] h-full w-0.5 bg-bw-100"></div>
            <div class="mx-1 flex h-full items-center border-b-2 border-bw-100 px-4 py-2">
              <span class="text-txt-card-base">依大盤賠率為準。</span>
              <span class="text-txt-attention">1支100元</span>
            </div>

            <div :class="introTableCol1Style">
              二、三星玩法
              <br />
              (有封牌機制)
            </div>
            <div class="mx-[2px] h-full w-0.5 bg-bw-100"></div>
            <div
              class="mx-1 flex h-full items-center border-b-2 border-bw-100 px-4 py-2 text-txt-card-base"
            >
              本遊戲賠率 二星(57倍)、三星(570倍)，依大盤賠率為準。
            </div>

            <div :class="introTableCol1Style">二星柱碰</div>
            <div class="mx-[2px] h-full w-0.5 bg-bw-100"></div>
            <div class="mx-1 h-full border-b-2 border-bw-100 px-4 py-2 text-txt-card-base">
              <div class="text-txt-attention"><strong>至少有一柱超過一個號碼。</strong></div>
              <div>只選 2 柱時，任何一柱不足 4 個號碼，一律不算組數，以散單計算。</div>
              <div>只選 3 柱時，任何一柱不足 3 個號碼，一律不算組數，以散單計算。</div>
              <div>只選 4 柱時，其中 3 柱至少有 2 個號碼，否則一律不算組數，以散單計算。</div>
              <div>5 柱以上（含）時，其中 3 柱至少有 2 個號碼，否則一律不算組數，以散單計算。</div>
            </div>

            <div :class="introTableCol1Style">三星柱碰</div>
            <div class="mx-[2px] h-full w-0.5 bg-bw-100"></div>
            <div class="mx-1 h-full border-b-2 border-bw-100 px-4 py-2 text-txt-card-base">
              <div class="text-txt-attention"><strong>至少有一柱超過一個號碼。</strong></div>
              <div>只選 3 柱時，任何一柱不足 4 個號碼，一律不算組數，以散單計算。</div>
              <div>只選 4 柱時，其中 3 柱至少有 3 個號碼，否則一律不算組數，以散單計算。</div>
              <div>5 柱以上（含）時，其中 3 柱至少有 2 個號碼，否則一律不算組數，以散單計算。</div>
            </div>

            <div :class="introTableCol1Style">單碰</div>
            <div class="mx-[2px] h-full w-0.5 bg-bw-100"></div>
            <div class="mx-1 h-full border-b-2 border-bw-100 px-4 py-2 text-txt-card-base">
              本金一律以
              <span class="font-medium text-txt-attention">散單</span>
              計算。
            </div>

            <div :class="introTableCol1Style">連柱碰</div>
            <div class="mx-[2px] h-full w-0.5 bg-bw-100"></div>
            <div class="mx-1 h-full border-b-2 border-bw-100 px-4 py-2 text-txt-card-base">
              <div>二星連碰再碰三星。</div>
              <div>右邊畫面至少要4個號碼，不足4個號碼時，一律不算組數，以散單計算。</div>
            </div>

            <div :class="introTableCol1Style">一比四</div>
            <div class="mx-[2px] h-full w-0.5 bg-bw-100"></div>
            <div class="mx-1 h-full border-b-2 border-bw-100 px-4 py-2 text-txt-card-base">
              <div>價格一律相同。</div>
              <div><span class="text-txt-attention">去除 </span> 號碼必須小於10個。</div>
              <div><span class="text-txt-attention">主支</span> 號碼必須大於39個。</div>
              <div>
                <span class="text-txt-attention">去除</span> 下注金額不可大於 主支 下注金額的4倍。
              </div>
              <div><span class="text-txt-attention">主支</span> 去除 與必須一同輸入才可送出。</div>
            </div>

            <div :class="introTableCol1Style">三星全車</div>
            <div class="mx-[2px] h-full w-0.5 bg-bw-100"></div>
            <div class="mx-1 h-full border-b-2 border-bw-100 px-4 py-2 text-txt-card-base">
              <div>選擇一個號碼作為全車代表號，與其他所有的號碼做三星組合下注。</div>
              <div>假設用15作為代表號碼，三星全車就是(15、01、02)~(15、48、49)的三星包牌。</div>
              <div class="font-semibold text-txt-card-tit">注意：</div>
              <div class="first-letter:text-txt-attention">
                ✦ 三星全車下注一筆單最少選擇5個號碼。
              </div>
              <div class="first-letter:text-txt-attention">
                ✦ 六合彩：每一個號碼的全車組合為1128組。
              </div>
              <div class="first-letter:text-txt-attention">
                ✦ 大樂透：每一個號碼的全車組合為1128組。
              </div>
              <div class="first-letter:text-txt-attention">
                ✦ 539：每一個號碼的全車組合為703組。
              </div>
              <div class="first-letter:text-txt-attention">
                ✦ 威力彩：每一個號碼的全車組合為666組。
              </div>
            </div>

            <div :class="introTableCol1Style">
              台號 <br />
              (有封牌機制)
            </div>
            <div class="mx-[2px] h-full w-0.5 bg-bw-100"></div>
            <div class="mx-1 h-full border-b-2 border-bw-100 px-4 py-2 text-txt-card-base">
              <div>開獎號碼由小排到大，2個數字為一組取個位數，共5組即為台號。</div>
              <div class="font-semibold text-txt-card-tit">如：</div>
              <div>開球號牌從小排到大為01、04、16、22、32、34，台號為14、46、62、22、24。</div>
              <div class="grid grid-cols-3">
                <div>第一組(01、04) - <span class="text-txt-attention">14</span></div>
                <div>第二組(04、16) - <span class="text-txt-attention">46</span></div>
                <div>第三組(16、22) - <span class="text-txt-attention">62</span></div>
                <div>第四組(22、32) - <span class="text-txt-attention">22</span></div>
                <div>第五組(32、34) - <span class="text-txt-attention">24</span></div>
              </div>
              <br />
              <div>若台號開球結果遇號碼重複，以雙倍獎金扣除一次下注金額計算。(最多兩倍)</div>
              <div class="font-semibold text-txt-card-tit">如：</div>
              <div>下注：台號78號1支(100元)，賠率8.5倍</div>
              <div>開球號牌從小排到大為 07、18、21、28、47、48，台號為 78、81、18、87、78</div>
              <div>
                則中獎計算方式為
                <span class="text-txt-attention">(100x8.5)x2=1700</span>
                ，再扣除一次下注金額
                <span class="text-txt-attention">1700-100=1600</span>
              </div>
            </div>

            <div :class="introTableCol1Style">
              特尾三<br />
              (有封牌機制)
            </div>
            <div class="mx-[2px] h-full w-0.5 bg-bw-100"></div>
            <div class="mx-1 h-full border-b-2 border-bw-100 px-4 py-2 text-txt-card-base">
              <div>、第三組、第四組個位數數字，即為特尾三。</div>
              <div>如：</div>
              <div>
                台號為 14、46、62、22、24，特尾三為
                <span class="text-txt-attention">622</span>
                。
              </div>
              <div>第二組(46)-6 第三組(62)-2 第四組(22)-2</div>
              <br />
              <div>＊彩特尾三副獎：特尾三中獎號碼的前後各1個號碼，賠率為10倍。</div>
            </div>

            <div :class="introTableCol1Style">自選不中</div>
            <div class="mx-[2px] h-full w-0.5 bg-bw-100"></div>
            <div class="mx-1 h-full border-b-2 border-bw-100 px-4 py-2 text-txt-card-base">
              <div>
                所投注的每 5 或 6 或 7 或 8 或 9 或 10 或 11 或 12
                個號碼為一組合，若當期開獎的六個正碼和特碼的號碼都不在該下注組合的號碼內，即視為中獎；其餘情形視為不中獎。
              </div>
              <div class="first-letter:text-txt-attention">
                ✦
                以五個號碼為一組為例，如：06、17、28、32、45為一組合，開獎的正碼號碼為02、05、11、20、25、31，
                特碼為36，沒有號碼落在該組合內則該組合為中獎；
              </div>
              <div class="first-letter:text-txt-attention">
                ✦
                如：開獎的正碼號碼為02、05、11、20、28、31，特碼為06，在該組合內出現一個或一個以上的號碼，則一律視為不中獎。
              </div>
            </div>

            <div :class="introTableCol1Style">天碰</div>
            <div class="mx-[2px] h-full w-0.5 bg-bw-100"></div>
            <div class="mx-1 h-full border-b-2 border-bw-100 px-4 py-2 text-txt-card-base">
              <div>
                <span class="text-txt-link">天碰2</span>
                <span>｜賠率240倍，2個號碼為一注，前一號為特別號，後一號為正碼1-6 </span>
              </div>
              <div>
                <span class="text-txt-link">天碰3</span>
                <span>｜賠率1800倍，3個號碼為一注，前一號為特別號，後二碼為正碼1-6。 </span>
              </div>
              <div>
                <span class="text-txt-link">天碰4</span>
                <span>｜賠率1800倍，4個號碼為一注，前一號為特別號，後三碼為正碼1-6。 </span>
              </div>
            </div>

            <div :class="introTableCol1Style">
              四星<br />
              (有封牌機制)
            </div>
            <div class="mx-[2px] h-full w-0.5 bg-bw-100"></div>
            <div class="mx-1 h-full border-b-2 border-bw-100 px-4 py-2 text-txt-card-base">
              <div class="text-txt-link">玩法</div>
              <div>四星玩法採調整賠率。</div>
              <div>未達指定組數，依照大盤調整賠率，有封牌機制。</div>
              <div>四星最少選擇4個號碼，至少1碰。</div>

              <div>
                <span class="text-txt-link">單碰</span>
                <span>｜單碰玩法不論打幾組，一律以當時大盤調整賠率為依據。</span>
              </div>
              <div>
                <span class="text-txt-link">連碰</span>
                <span>｜最少4個號碼。可用直接點號或快速選項，消除號碼直接點掉即可。</span>
              </div>
              <div>
                <span class="text-txt-link">柱碰</span>
                <span>
                  ｜
                  <span class="text-txt-attention">最少有一柱超過一個號碼</span>
                  。最少4柱。5柱以上(含)時，其中1柱至少有2個號碼，否則一律不算組數，以散單計算。
                </span>
              </div>
              <div>
                <span class="text-txt-link">雙星連碰柱</span>
                <span>｜先選擇二星連碰號碼，再選柱碰號碼組成四星，柱碰號碼最少2柱。</span>
              </div>
              <div>
                <span class="text-txt-link">三星連碰柱</span>
                <span>｜先選擇三星連碰號碼，再選柱碰號碼組成四星。</span>
              </div>
              <div>
                <span class="text-txt-link">雙連碰</span>
                <span>｜選擇兩組二星連碰號碼組成四星。</span>
              </div>
            </div>

            <div :class="introTableCol1Style">
              五星<br />
              (有封牌機制)
            </div>
            <div class="mx-[2px] h-full w-0.5 bg-bw-100"></div>
            <div class="mx-1 h-full border-b-2 border-bw-100 px-4 py-2 text-txt-card-base">
              <div class="text-txt-link">玩法</div>
              <div>五星玩法採調整 <span class="text-txt-attention">賠率</span> 。</div>
              <div>
                未達指定組數，依照大盤調整賠率，<span class="text-txt-attention">有封牌機制</span>。
              </div>
              <div>五星最少選擇5個號碼，至少1碰。</div>
              <div>
                <span class="text-txt-link">單碰</span>
                <span>｜單碰玩法不論打幾組，一律以當時大盤調整賠率為依據。 </span>
              </div>
              <div>
                <span class="text-txt-link">連碰</span>
                <span>｜最少5個號碼。可用直接點號或快速選項，消除號碼直接點掉即可。 </span>
              </div>
              <div>
                <span class="text-txt-link">柱碰</span>
                <span>｜最少有一柱超過一個號碼。最少5柱。 </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mx-auto max-w-[900px] p-6 font-medium">
        <div class="rounded bg-txt-card-tit p-4 text-white">
          <h2 class="text-lg font-bold">賠率表</h2>
        </div>

        <div class="p-5 text-center text-txt-attention">
          以下為基本賠率，盤中下單時一律以當時大盤調整賠率為依據
        </div>

        <div class="flex h-7 items-center justify-center rounded bg-[#7E7E7E] p-4 text-white">
          <h3 class="text-sm font-bold">六合台號賠率表</h3>
        </div>

        <div class="grid grid-flow-row auto-rows-min grid-cols-11 text-center">
          <div
            v-for="item in oddsHeads"
            :key="item"
            class="flex h-6 items-center justify-center border-b-2 border-white bg-bw-100 text-[13px] text-txt-card-tit"
          >
            {{ item }}
          </div>

          <template v-for="(odds, rowIndex) in lotteryOdds" :key="rowIndex">
            <div
              v-for="(odd, colIndex) in odds"
              :key="odd"
              :class="[
                'flex h-8 items-center justify-center text-[13px]',
                {
                  'border-b-2 border-white bg-bw-100 font-semibold text-txt-card-tit':
                    colIndex === 0,
                  'border-b-2 border-r-2 border-bw-100 font-medium text-txt-card-base':
                    colIndex > 0,
                },
              ]"
            >
              {{ odd }}
            </div>
          </template>
        </div>

        <div class="mt-3 flex h-7 items-center justify-center rounded bg-[#7E7E7E] p-4 text-white">
          <h3 class="text-sm font-bold">特尾三倍數表</h3>
        </div>

        <div class="grid grid-flow-col grid-cols-6 grid-rows-3">
          <div
            v-for="index in 17"
            :key="index + 1"
            class="flex h-8 border-b-2 border-r-2 border-t-2 border-b-bw-100 border-r-bw-100 border-t-white text-[13px] text-txt-card-tit"
          >
            <div class="flex flex-1 items-center justify-center bg-bw-100 font-semibold">
              {{ index + 1 }}線
            </div>
            <div class="flex flex-1 items-center justify-center font-normal">220倍</div>
          </div>
        </div>
      </div>

      <div class="mx-auto max-w-[900px] px-6 py-10 font-medium">
        <div class="rounded bg-txt-card-tit p-4 text-white">
          <h2 class="text-lg font-bold">快選說明</h2>
        </div>

        <div
          class="mb-[1px] mt-5 flex h-7 items-center justify-center rounded bg-[#7E7E7E] p-4 text-white"
        >
          <h3 class="text-sm font-bold">波段</h3>
        </div>

        <div class="grid grid-cols-[90px_1fr] gap-y-[1px] border-b-2 border-r-2 border-bw-100">
          <div class="flex items-center justify-center bg-wave-red text-[13px] text-white">紅</div>
          <div class="flex items-center gap-2 px-4 py-2">
            <div
              v-for="redBall in redBalls"
              :key="redBall"
              class="flex h-8 w-8 items-center justify-center rounded-full bg-wave-red text-xl font-semibold text-white"
            >
              {{ padToTwoDigits(redBall) }}
            </div>
          </div>
        </div>

        <div class="grid grid-cols-[90px_1fr] gap-y-[1px] border-b-2 border-r-2 border-bw-100">
          <div class="flex items-center justify-center bg-wave-blue text-[13px] text-white">藍</div>
          <div class="flex items-center gap-2 px-4 py-2">
            <div
              v-for="blueBall in blueBalls"
              :key="blueBall"
              class="flex h-8 w-8 items-center justify-center rounded-full bg-wave-blue text-xl font-semibold text-white"
            >
              {{ padToTwoDigits(blueBall) }}
            </div>
          </div>
        </div>

        <div class="grid grid-cols-[90px_1fr] gap-y-[1px] border-b-2 border-r-2 border-bw-100">
          <div class="flex items-center justify-center bg-wave-green text-[13px] text-white">
            綠
          </div>
          <div class="flex items-center gap-2 px-4 py-2">
            <div
              v-for="greenBall in greenBalls"
              :key="greenBall"
              class="flex h-8 w-8 items-center justify-center rounded-full bg-wave-green text-xl font-semibold text-white"
            >
              {{ padToTwoDigits(greenBall) }}
            </div>
          </div>
        </div>

        <div class="mt-5 flex h-7 items-center justify-center rounded bg-[#7E7E7E] p-4 text-white">
          <h3 class="text-sm font-bold">尾數</h3>
        </div>

        <div class="grid grid-cols-10 grid-rows-[24px,repeat(3,48px)] border-l-2 border-bw-100">
          <div
            v-for="num in 10"
            :key="num"
            class="grid h-6 place-items-center bg-bw-100 text-[13px] text-txt-card-tit"
          >
            {{ num - 1 }}
          </div>
          <div class="border-b-2 border-r-2 border-bw-100"></div>
          <div
            v-for="num in 29"
            :key="num"
            class="grid place-items-center border-b-2 border-r-2 border-bw-100"
          >
            <div
              :class="[
                'grid h-8 w-8 place-items-center rounded-full  text-xl font-semibold text-white',
                {
                  'bg-wave-red': num <= 10 || num === 20,
                  'bg-wave-blue': num > 10 && num < 20,
                  'bg-wave-green': num >= 20,
                },
              ]"
            >
              {{ padToTwoDigits(num) }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
