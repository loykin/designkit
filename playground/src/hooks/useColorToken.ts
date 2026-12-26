import { useCallback, useSyncExternalStore } from 'react'

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => observer.disconnect()
}

const getThemeClass = () => document.documentElement.className

/**
 * Resolves theme tokens for charts. Canvas cannot read `var(--chart-1)`, so chart data names a
 * token (`chart-1`, `warning`) and the viewer resolves it here, again when dark mode changes.
 */
export function useColorToken() {
  const themeClass = useSyncExternalStore(subscribe, getThemeClass)
  return useCallback(
    (token: string) =>
      getComputedStyle(document.documentElement).getPropertyValue(`--${token}`).trim(),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the class decides the values
    [themeClass],
  )
}
