import { safeUrl } from '../utils/safeUrl'

const PUBLIC_URL = `${import.meta.env.VITE_ADMIN_API_URL}/public-api/v1`
const TIMEOUT_MS = 8000
const CARD_TYPES = ['physical', 'ecode']

const text = (value) => (typeof value === 'string' && value.trim() ? value.trim() : null)

function cleanRate(row) {
  const rate = Number(row?.rate)
  const country = text(row?.country)
  const cardType = row?.cardType ?? row?.card_type
  const currency = text(row?.currency)?.toUpperCase()
  if (!country || !CARD_TYPES.includes(cardType) || !Number.isFinite(rate) || rate <= 0) return null
  return { country, cardType, rate, currency: /^[A-Z]{3}$/.test(currency ?? '') ? currency : 'USD' }
}

// keeps only brands with a valid id, name and at least one usable rate
function cleanBrands(data) {
  if (!Array.isArray(data)) return []
  return data
    .map((brand) => ({
      id: brand?.id,
      name: text(brand?.name),
      logo: safeUrl(brand?.logo),
      rates: Array.isArray(brand?.rates) ? brand.rates.map(cleanRate).filter(Boolean) : [],
    }))
    .filter((brand) => brand.id != null && brand.name && brand.rates.length)
}

// Active gift card brands with their rates, from GET /public-api/v1/giftcards/rates
export async function getGiftCardRates(signal) {
  const timeout = AbortSignal.timeout(TIMEOUT_MS)
  const response = await fetch(`${PUBLIC_URL}/giftcards/rates`, {
    credentials: 'omit',
    headers: { Accept: 'application/json' },
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  })
  if (!response.ok) throw new Error('Could not load gift card rates')
  const body = await response.json()
  return cleanBrands(body.data ?? body)
}
