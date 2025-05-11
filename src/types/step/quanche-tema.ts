import type { PlayControlCommonOption } from '@/types'

export type QuancheTemaPlayData = {
  CF0: {
    number: {
      [key: string]: {
        linked: boolean // 是否連動控盤換算
      }
    }
  }
  CF1: {
    CTA: {
      CGM: {
        number: {
          [key: string]: PlayControlCommonOption
        }
        play?: {
          [key: string]: {
            set: {
              [key: string]: PlayControlCommonOption
            }
          }
        }
      }
      CGS: {
        number: {
          [key: string]: PlayControlCommonOption
        }
        play?: {
          [key: string]: {
            set: {
              [key: string]: PlayControlCommonOption
            }
          }
        }
      }
    }
    CTB: {
      CGM: {
        number: {
          [key: string]: PlayControlCommonOption
        }
        play?: {
          [key: string]: {
            set: {
              [key: string]: PlayControlCommonOption
            }
          }
        }
      }
      CGS: {
        number: {
          [key: string]: PlayControlCommonOption
        }
        play?: {
          [key: string]: {
            set: {
              [key: string]: PlayControlCommonOption
            }
          }
        }
      }
    }
  }
  CF2: {
    CTA: {
      CGM: {
        number: {
          [key: string]: PlayControlCommonOption
        }
        play?: {
          [key: string]: {
            set: {
              [key: string]: PlayControlCommonOption
            }
          }
        }
      }
      CGS: {
        number: {
          [key: string]: PlayControlCommonOption
        }
        play?: {
          [key: string]: {
            set: {
              [key: string]: PlayControlCommonOption
            }
          }
        }
      }
    }
    CTB: {
      CGM: {
        number: {
          [key: string]: PlayControlCommonOption
        }
        play?: {
          [key: string]: {
            set: {
              [key: string]: PlayControlCommonOption
            }
          }
        }
      }
      CGS: {
        number: {
          [key: string]: PlayControlCommonOption
        }
        play?: {
          [key: string]: {
            set: {
              [key: string]: PlayControlCommonOption
            }
          }
        }
      }
    }
  }
}
