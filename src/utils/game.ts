import { zodiacSets, ballColorSets } from './constants'

export const getZodiacByNumber = (number: number): string | undefined => {
  for (const [zodiac, numbers] of Object.entries(zodiacSets)) {
    if (numbers.has(number)) {
      return zodiac
    }
  }
  return ''
}

export const getBallColorByNumber = (number: number): string | undefined => {
  for (const [color, numbers] of Object.entries(ballColorSets)) {
    if (numbers.has(number)) {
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
