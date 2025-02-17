// TODO: 與星碰計算的 MR 合併
export const combination = (n: number, k: number) => {
  if (k > n) return 0
  if (k === 0 || k === n) return 1

  let numerator = 1
  let denominator = 1

  for (let i = 1; i <= k; i++) {
    numerator *= n - i + 1
    denominator *= i
  }

  return numerator / denominator
}
