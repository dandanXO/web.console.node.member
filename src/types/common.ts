export interface TabItem {
  id: number
  title: string
  value: any
}

export interface ColorCategory {
  all: number[]
  bigSmall: {
    big: number[]
    small: number[]
  }
  oddEven: {
    odd: number[]
    even: number[]
  }
  multiple: {
    bigOdd: number[]
    bigEven: number[]
    smallOdd: number[]
    smallEven: number[]
  }
}
