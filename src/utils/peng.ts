/**
 * 取得連碰數
 * @param n 球數
 * @param s 星數
 * @return 碰數
 */
export const getLianpengCount = (n: number, s: number): number => {
  if (n < s) return 0

  let small = s
  let large = n - s
  if (small > large) {
    small = n - s
    large = s
  }

  let fraction = 1
  let denominator = 1
  for (let i = 1; i <= small; i += 1) {
    fraction *= large + i
    denominator *= i
  }

  const result = fraction / denominator
  return result
}

/**
 * 取得柱碰數
 * @param ns 每柱球數
 * @param s 星數
 * @return 碰數
 */
export const getZhupengCount = (ns: number[], s: number) => {
  if (ns.length < s) return 0

  let combinations: any[] = [[]]

  ns.forEach((n) => {
    combinations.forEach((combination) => {
      if (combination.length === s) {
        return
      }
      combinations.push([n].concat(combination))
    })
  })

  combinations.shift()
  combinations = combinations.filter((combination) => combination.length === s)

  let result = 0
  combinations.forEach((combination) => {
    let product = 1
    combination.forEach((c: number) => {
      product *= c
    })
    result += product
  })

  /** 組數最低為1 */
  return result === 0 ? 1 : result
}

/**
 * 取得雙星連柱碰數
 * @param l 連二星球數
 * @param z 組三星球數
 * @return 碰數
 */
export const getShuangxingLianzhupengCount = (l: number, z: number) =>
  getLianpengCount(l, 2) * getZhupengCount([z], 1)

/**
 * 取得雙連碰數
 * @param l1 連二星球數
 * @param l2 連二星球數
 * @return 碰數
 */
export const getShuangLianpengCount = (l1: number, l2: number) =>
  getLianpengCount(l1, 2) * getLianpengCount(l2, 2)

/**
 * 取得天地碰二星連碰數
 * @param specialSet 特碼球號
 * @param generalSet 正碼球號
 * @returns 碰數
 */
export const getTiandipeng2LianpengCount = (specialSet: string[], generalSet: string[]) => {
  const overlap = specialSet.filter((n) => generalSet.includes(n)).length
  // 特碼區號碼數 X 正碼區號碼數 - 二區號碼重複數
  console.log(specialSet, generalSet, overlap)
  return specialSet.length * generalSet.length - overlap
}

/**
 * 取得天地碰三星連碰數
 * @param specialSet 特碼球號
 * @param generalSet 正碼球號
 * @returns 碰數
 */
export const getTiandipeng3LianpengCount = (specialSet: string[], generalSet: string[]) => {
  const overlap = specialSet.filter((n) => generalSet.includes(n)).length
  const generalCount = generalSet.length
  const generalCombo = (generalCount * (generalCount - 1)) / 2 // C(n,2) = n*(n-1)/2
  // 特碼區號碼數 X C(正碼區號碼數,2) - 二區號碼重複數 X (正碼區號碼數-1)
  return specialSet.length * generalCombo - overlap * (generalCount - 1)
}

/**
 * 取得特碼柱與正碼柱重複球數總和
 * @param sets 球柱
 * @returns 球數
 */
export const getTiandiPengOverlapTotal = (sets: string[][]) => {
  const specialSet = sets[0] // 特碼柱
  const generalSet = sets.slice(1).flat() // 正碼柱扁平化
  let result = 0
  for (const num of specialSet) {
    if (generalSet.includes(num)) result++
  }
  return result
}

/**
 * 取得不含特碼的正碼柱的球數總和
 * @param sets
 * @returns 球數
 */
export const getPartialOverlapZhengmaZhuTotal = (sets: string[][]) => {
  const specialSet = sets[0] // 特碼柱
  const generalSets = sets.slice(1) // 其餘柱為正碼

  let result = 0
  for (const num of specialSet) {
    // 哪些正碼柱有重複特碼
    const overlapArr = generalSets.map((set) => set.includes(num)) // e.g [false, true, false]

    // 若所有正碼柱都不含特碼，則跳過
    if (!overlapArr.filter(Boolean).length) continue

    // 若有部分含，部分不含特碼的正碼柱，則對不含特碼的正碼柱累加球數
    for (let i = 0; i < overlapArr.length; i++) {
      if (!overlapArr[i]) {
        result += generalSets[i].length
      }
    }
  }

  return result
}

/**
 * 取得天地碰2星柱碰數(目前沒有天地碰2星柱碰)
 * @param sets 每柱球數
 * @return 碰數
 */
export const getTiandipeng2ZhupengCount = (sets: string[][]) => {
  const specialLen = sets[0].length
  const generalLens = sets.slice(1).reduce((sum, set) => sum + set.length, 0)
  const overlap = getTiandiPengOverlapTotal(sets)
  // 特碼柱號碼數 * (正碼各柱的號碼數總和) - (特碼柱中號碼有出現在正碼柱，每出現一次，就計算 1 次)
  return specialLen * generalLens - overlap
}

/**
 * 取得天地碰3星柱碰數
 * @param sets 每柱球數
 * @return 碰數
 */
export const getTiandipeng3ZhupengCount = (sets: string[][]) => {
  const specialLen = sets[0].length
  const generalLens = sets.slice(1).map((set) => set.length)
  const zhuPeng = getZhupengCount(generalLens, 2)
  const partialOverlap = getPartialOverlapZhengmaZhuTotal(sets)
  // 特碼柱號碼數 * (正碼各柱的柱碰組合數) - (特碼柱中號碼有出現在正碼柱，每出現一次，就計算其餘沒出現該號碼的正碼柱號碼數總和)
  return specialLen * zhuPeng - partialOverlap
}
