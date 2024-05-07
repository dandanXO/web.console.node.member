class Events {
  public events = new Map()

  on(key: string, fn: Function) {
    if (typeof fn !== 'function') return

    if (this.events.has(key)) {
      this.events.set(key, [...this.events.get(key), fn])
    } else {
      this.events.set(key, [fn])
    }
  }

  emit(key: string, ...arg: any) {
    if (!this.events.has(key)) return

    this.events.get(key).forEach((fn: Function) => fn(...arg))
  }
}

export default Events
