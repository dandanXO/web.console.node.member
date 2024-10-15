export const setRootFontSize = (breakpoint: number = 640, baseWidth: number = 375) => {
  const width = document.documentElement.clientWidth
  const fontSize = width <= breakpoint ? (width / baseWidth) * 16 : (width / breakpoint) * 16
  document.documentElement.style.fontSize = `${fontSize}px`
}
