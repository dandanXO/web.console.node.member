/**
 * Prevent user input non-number data
 */
export const preventNonNumberKeyDown = (e: KeyboardEvent) => {
  if (['e', 'E', '+', '-', '.'].includes(e.key)) {
    e.preventDefault()
  }
}
