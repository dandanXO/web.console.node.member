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
