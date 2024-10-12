export const setRootFontSize = () => {
  const width = document.documentElement.clientWidth
  const fontSize = width <= 640 ? (width / 375) * 16 : (width / 640) * 16
  document.documentElement.style.fontSize = `${fontSize}px`
}
