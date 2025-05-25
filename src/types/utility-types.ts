declare global {
  /** 仿造 Vue StyleValue type 為 className 創建一個類型 */
  type ClassValue = false | null | undefined | string | Record<string, boolean> | Array<ClassValue>

  type DeepPartial<T> = {
    [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
  }
}

export {}
