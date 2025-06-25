/**
 * 填補 0 開頭字串
 *
 * Examples:
 * - (num = 1, len = 2) => 01
 * - (num = 1, len = 3) => 001
 * - (num = 12, len = 3) => 012
 */
export const padLeadingZero = (num: string | number, len: number): string => {
  return Array(len + 1 - num.toString().length).join('0') + num.toString()
}

/**
 * 取得一個數字中每個獨立數字的加總數值
 *
 * Examples:
 * 13 => 1 + 3 = 4
 * 49 => 4 + 9 = 13
 */
export const getDigitsSum = (num: number) =>
  num
    .toString()
    .split('')
    .map((s) => +s)
    .reduce((acc, curr) => (acc += curr), 0)

/**
 * 此函數將數字轉換為字串，保留 `digits` 位小數，並移除尾部的 '0'
 *
 * Examples:
 *
 * When digits = 2
 * - 10.00 => "10"
 * - 10.10 => "10.1"
 * - 10.12 => "10.12"
 * - 10.120 => "10.12"
 * - -300.00 => "-300.00"
 * - Invalid input => ""
 */
export const toFixedWithoutTrailingZero = (
  num: number | string | undefined,
  digits = 2,
): string => {
  if (typeof num !== 'number' && typeof num !== 'string') {
    return ''
  }

  const numberValue = typeof num === 'string' ? parseFloat(num) : num
  if (isNaN(numberValue)) {
    return ''
  }

  const fixedString = numberValue.toFixed(digits)

  // Regular expression explanation:
  // \.      - Matches a decimal point (required)
  // 0+      - Matches one or more zeros
  // $       - Ensures the match is at the end of the string
  const result = fixedString.replace(/\.0+$/, '')

  return result
}
