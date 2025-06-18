import { qiuseSets } from './constants'

export const getBallColorByNumber = (number: string): string | undefined => {
  for (const [color, numbers] of Object.entries(qiuseSets)) {
    if (numbers.has(parseInt(number))) {
      return color
    }
  }
  return ''
}

export const getSumByNumbers = (numbers: number[]): number => {
  return numbers.reduce((acc, curr) => acc + curr, 0)
}

export const isBigNumbers = (number: number): boolean => {
  return number >= 151
}

export const isOddNumbers = (number: number): boolean => {
  return number % 2 !== 0
}
