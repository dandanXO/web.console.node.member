/**
 * 取得連碰組數
 * @param n 球數
 * @param s 星數
 * @return 組數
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
 * 取得柱碰組數
 * @param ns 每柱球數
 * @param s 星數
 * @return 組數
 */
export const getZhupengCount = (ns: number[], s: number): number => {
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
 * 取得天地柱碰組數
 * @param ns 每柱球數
 * @return 組數
 */
export const getTiandiZhupengCount = (ns: number[]): number => {
  if (ns.length < 3) return 0

  const specialNumber = ns[0]
  const regularNumbers = ns.slice(1)

  let sum = 0

  // 此段可用演算法優化, 但為了可讀性, 先不優化 ((Ex)^2 - Ex^2)/2
  for (let i = 0; i < regularNumbers.length - 1; i++) {
    for (let j = i + 1; j < regularNumbers.length; j++) {
      sum += regularNumbers[i] * regularNumbers[j]
    }
  }

  // formula: Tema * 所有正碼兩兩相乘的總和
  return specialNumber * sum
}

/**
 * 取得雙星連柱碰組數
 * @param l 連二星球數
 * @param z 組三星球數
 */
export const getShuangxingLianzhupengCount = (l: number, z: number) =>
  getLianpengCount(l, 2) * getZhupengCount([z], 1)

/**
 * 取得雙連碰組數
 * @param l1 連二星球數
 * @param l2 連二星球數
 */
export const getShuangLianpengCount = (l1: number, l2: number) =>
  getLianpengCount(l1, 2) * getLianpengCount(l2, 2)
