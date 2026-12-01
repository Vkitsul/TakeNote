// Dark paper: changes only what is shown, never the saved data. The interface itself is always dark.
// - pages, paper and PDFs are inverted (like the darkFilter() CSS filter)
// - "black" ink (dark, low-saturation colors) turns light; other colors stay the same
// Turning dark mode off restores everything; PDF export always uses the original colors.
import { Capacitor } from '@capacitor/core'
import { settings, saveSettings } from './settings.js'
import { hexToRgb, rgbToHex } from './util.js'

// Dark paper inverts fully (pure black) or 90% (dark gray), depending on settings.blackPaper.
const invertAmount = () => (settings.blackPaper ? 1 : 0.9)
export const darkFilter = () => `invert(${invertAmount()}) hue-rotate(180deg)`

const listeners = new Set()
const inkCache = new Map()
const paperCache = new Map()

export const isDark = () => !!settings.dark

export function onTheme(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function setDark(v) {
  settings.dark = !!v
  saveSettings()
  inkCache.clear()
  paperCache.clear()
  applyTheme()
  for (const fn of listeners) fn()
}

export function setBlackPaper(v) {
  settings.blackPaper = !!v
  saveSettings()
  if (!isDark()) return applyTheme()
  inkCache.clear()
  paperCache.clear()
  applyTheme()
  for (const fn of listeners) fn()
}

export function applyTheme() {
  const dark = isDark()
  document.documentElement.classList.toggle('dark', dark)
  document.documentElement.classList.toggle('black', !!settings.blackPaper)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#2b2b2b')
  if (Capacitor.isNativePlatform()) {
    // the interface is always dark, so the system bars always use light icons
    import('@capacitor/core')
      .then(({ SystemBars, SystemBarsStyle }) => SystemBars.setStyle({ style: SystemBarsStyle.Dark }))
      .catch(() => {})
  }
}

// Color used to draw a stroke on screen.
export function displayColor(hex) {
  if (!isDark()) return hex
  let c = inkCache.get(hex)
  if (c) return c
  const [r, g, b] = hexToRgb(hex).map((v) => v / 255)
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  if (max < 0.45 && max - min < 0.2) {
    // "black": inverts the lightness keeping the hue, then moves it toward white
    const k = 1 - max - min
    const mix = (v) => ((v + k) * 0.6 + 0.4) * 255
    c = rgbToHex(mix(r), mix(g), mix(b))
  } else c = hex
  inkCache.set(hex, c)
  return c
}

// Same result as darkFilter() applied to a solid color (for the paper background).
export function displayPaper(hex) {
  if (!isDark()) return hex
  let c = paperCache.get(hex)
  if (c) return c
  const a = invertAmount()
  const inv = hexToRgb(hex).map((v) => {
    const x = v / 255
    return (1 - a) * x + a * (1 - x)
  })
  const [r, g, b] = inv
  const cl = (v) => Math.min(1, Math.max(0, v)) * 255
  c = rgbToHex(
    cl(-0.574 * r + 1.43 * g + 0.144 * b),
    cl(0.426 * r + 0.43 * g + 0.144 * b),
    cl(0.426 * r + 1.43 * g - 0.856 * b)
  )
  paperCache.set(hex, c)
  return c
}
