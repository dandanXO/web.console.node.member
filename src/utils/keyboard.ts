export const handleKeyDown = (e: KeyboardEvent) => {
  if (['e', 'E', '+', '-'].includes(e.key)) {
    e.preventDefault()
  }
}
