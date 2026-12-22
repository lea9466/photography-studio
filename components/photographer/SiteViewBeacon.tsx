'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

type SiteViewBeaconProps = {
  studioId: string
}

/** Israel-time calendar date, matching the server's day boundary. */
function todayInIsrael(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem' }).format(new Date())
}

function readStorage(storage: Storage, key: string): string | null {
  try {
    return storage.getItem(key)
  } catch {
    return null
  }
}

function writeStorage(storage: Storage, key: string, value: string) {
  try {
    storage.setItem(key, value)
  } catch {
    // Private mode / storage disabled — counting still works, just less precise.
  }
}

/**
 * Counts one public-site page view (see app/api/site-view/route.ts). Renders
 * nothing. Runs in the browser so cached pages are counted too.
 *
 * Stored in the visitor's browser, nothing personal and never sent anywhere:
 * - localStorage `stg_seen_<studioId>` = today's date → "already visited today"
 * - sessionStorage `stg_counted_<studioId>` = paths already counted in this tab
 *   → a refresh of the same page isn't counted twice
 */
export function SiteViewBeacon({ studioId }: SiteViewBeaconProps) {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof navigator === 'undefined' || navigator.webdriver) return

    const countedKey = `stg_counted_${studioId}`
    const counted = new Set(
      (readStorage(sessionStorage, countedKey) ?? '').split('\n').filter(Boolean)
    )
    if (counted.has(pathname)) return
    counted.add(pathname)
    writeStorage(sessionStorage, countedKey, [...counted].join('\n'))

    const seenKey = `stg_seen_${studioId}`
    const today = todayInIsrael()
    const newVisitor = readStorage(localStorage, seenKey) !== today
    if (newVisitor) writeStorage(localStorage, seenKey, today)

    const payload = JSON.stringify({ studioId, newVisitor })
    const sent =
      typeof navigator.sendBeacon === 'function' &&
      navigator.sendBeacon('/api/site-view', new Blob([payload], { type: 'application/json' }))
    if (!sent) {
      void fetch('/api/site-view', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: payload,
        keepalive: true,
      }).catch(() => {})
    }
  }, [studioId, pathname])

  return null
}
