import { useEffect, useState } from 'react'
import { getPublicSettings } from '../services/publicSite.service'

const EMPTY = {
  storeLinks: { ios: null, android: null },
  contact: { email: null, legalEmail: null, ambassadorEmail: null, phone: null, address: null },
  social: { facebook: null, x: null, telegram: null, tiktok: null, youtube: null },
  site: { name: null, tagline: null },
}

// shared by every component on the site, so the settings are requested once
let cached = null
let pending = null

function loadOnce() {
  if (cached) return Promise.resolve(cached)
  pending ??= getPublicSettings()
    .then((settings) => {
      cached = settings
      return settings
    })
    .finally(() => {
      pending = null
    })
  return pending
}

// App store links and support details set by the admin, empty until they are filled in
export function usePublicSettings() {
  const [settings, setSettings] = useState(cached)

  useEffect(() => {
    if (cached) return
    let active = true
    loadOnce()
      .then((result) => active && setSettings(result))
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  return { ...EMPTY, ...settings }
}
