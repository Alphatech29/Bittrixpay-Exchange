import { safeUrl } from '../utils/safeUrl'

// Public website data, no login needed
const PUBLIC_URL = `${import.meta.env.VITE_ADMIN_API_URL}/public-api/v1`
const TIMEOUT_MS = 8000

const text = (value) => (typeof value === 'string' && value.trim() ? value.trim() : null)

// keeps only the expected fields, so nothing unexpected from the server reaches the pages
function cleanSettings(data) {
  const store = data?.storeLinks ?? {}
  const contact = data?.contact ?? {}
  const social = data?.social ?? {}
  return {
    site: { name: text(data?.site?.name), tagline: text(data?.site?.tagline) },
    storeLinks: { ios: safeUrl(store.ios), android: safeUrl(store.android) },
    contact: {
      email: text(contact.email),
      legalEmail: text(contact.legalEmail),
      ambassadorEmail: text(contact.ambassadorEmail),
      phone: text(contact.phone),
      address: text(contact.address),
    },
    social: {
      facebook: safeUrl(social.facebook),
      x: safeUrl(social.x),
      telegram: safeUrl(social.telegram),
      tiktok: safeUrl(social.tiktok),
      youtube: safeUrl(social.youtube),
    },
  }
}

export async function getPublicSettings(signal) {
  const timeout = AbortSignal.timeout(TIMEOUT_MS)
  const response = await fetch(`${PUBLIC_URL}/settings`, {
    credentials: 'omit',
    cache: 'no-cache',
    headers: { Accept: 'application/json' },
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  })
  if (!response.ok) throw new Error('Could not load site settings')
  const body = await response.json()
  return cleanSettings(body.data ?? body)
}
