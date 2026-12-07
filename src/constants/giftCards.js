// Gift card brands shown on the website. Live rates and the final supported list come from the backend.

export const GIFT_CARD_CATEGORIES = ['Shopping', 'Gaming', 'Entertainment', 'Food and travel', 'Payment']

const logo = (key) => `/giftcards/brands/${key}.svg`

export const GIFT_CARD_BRANDS = [
  { key: 'amazon', name: 'Amazon', category: 'Shopping' },
  { key: 'apple', name: 'Apple', category: 'Entertainment', aliases: ['apple gift card'] },
  { key: 'itunes', name: 'iTunes', category: 'Entertainment' },
  { key: 'googleplay', name: 'Google Play', category: 'Entertainment' },
  { key: 'steam', name: 'Steam', category: 'Gaming' },
  { key: 'razer', name: 'Razer Gold', category: 'Gaming', aliases: ['razer'] },
  { key: 'playstation', name: 'PlayStation', category: 'Gaming', aliases: ['psn'] },
  { key: 'xbox', name: 'Xbox', category: 'Gaming' },
  { key: 'nintendo', name: 'Nintendo eShop', category: 'Gaming', aliases: ['nintendo'] },
  { key: 'ebay', name: 'eBay', category: 'Shopping' },
  { key: 'walmart', name: 'Walmart', category: 'Shopping' },
  { key: 'target', name: 'Target', category: 'Shopping' },
  { key: 'bestbuy', name: 'Best Buy', category: 'Shopping' },
  { key: 'sephora', name: 'Sephora', category: 'Shopping' },
  { key: 'nordstrom', name: 'Nordstrom', category: 'Shopping' },
  { key: 'macys', name: 'Macy’s', category: 'Shopping', aliases: ['macys', 'macy s'] },
  { key: 'nike', name: 'Nike', category: 'Shopping' },
  { key: 'adidas', name: 'Adidas', category: 'Shopping' },
  { key: 'zara', name: 'Zara', category: 'Shopping' },
  { key: 'hm', name: 'H&M', category: 'Shopping', aliases: ['h m', 'hm'] },
  { key: 'ikea', name: 'IKEA', category: 'Shopping' },
  { key: 'homedepot', name: 'The Home Depot', category: 'Shopping', aliases: ['home depot'] },
  { key: 'etsy', name: 'Etsy', category: 'Shopping' },
  { key: 'gamestop', name: 'GameStop', category: 'Gaming' },
  { key: 'roblox', name: 'Roblox', category: 'Gaming' },
  { key: 'battledotnet', name: 'Battle.net', category: 'Gaming', aliases: ['battlenet', 'blizzard'] },
  { key: 'riotgames', name: 'Riot Games', category: 'Gaming', aliases: ['riot', 'valorant', 'league of legends'] },
  { key: 'epicgames', name: 'Epic Games', category: 'Gaming', aliases: ['fortnite'] },
  { key: 'ea', name: 'EA Play', category: 'Gaming', aliases: ['ea', 'electronic arts'] },
  { key: 'ubisoft', name: 'Ubisoft', category: 'Gaming' },
  { key: 'pubg', name: 'PUBG UC', category: 'Gaming', aliases: ['pubg'] },
  { key: 'twitch', name: 'Twitch', category: 'Entertainment' },
  { key: 'netflix', name: 'Netflix', category: 'Entertainment' },
  { key: 'spotify', name: 'Spotify', category: 'Entertainment' },
  { key: 'audible', name: 'Audible', category: 'Entertainment' },
  { key: 'crunchyroll', name: 'Crunchyroll', category: 'Entertainment' },
  { key: 'starbucks', name: 'Starbucks', category: 'Food and travel' },
  { key: 'mcdonalds', name: 'McDonald’s', category: 'Food and travel', aliases: ['mcdonalds', 'mcdonald s'] },
  { key: 'kfc', name: 'KFC', category: 'Food and travel' },
  { key: 'uber', name: 'Uber', category: 'Food and travel' },
  { key: 'ubereats', name: 'Uber Eats', category: 'Food and travel' },
  { key: 'doordash', name: 'DoorDash', category: 'Food and travel' },
  { key: 'airbnb', name: 'Airbnb', category: 'Food and travel' },
  { key: 'visa', name: 'Visa', category: 'Payment', aliases: ['vanilla visa'] },
  { key: 'mastercard', name: 'Mastercard', category: 'Payment', aliases: ['vanilla mastercard'] },
  { key: 'americanexpress', name: 'American Express', category: 'Payment', aliases: ['amex'] },
].map((brand) => ({ ...brand, src: logo(brand.key) }))

const normalise = (value) => String(value ?? '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()

// Finds the local logo entry for a brand name sent by the backend, preferring the closest match
export function matchLocalBrand(name) {
  const target = ` ${normalise(name)} `
  let best = null
  let bestLength = 0
  for (const brand of GIFT_CARD_BRANDS) {
    for (const candidate of [brand.name, brand.key, ...(brand.aliases ?? [])]) {
      const words = normalise(candidate)
      if (words && target.includes(` ${words} `) && words.length > bestLength) {
        best = brand
        bestLength = words.length
      }
    }
  }
  return best
}

const SPECIAL_REGIONS = { UK: 'United Kingdom', EU: 'Europe', GLOBAL: 'Global' }
const PRIORITY = ['US', 'UK']
const regionNames = typeof Intl.DisplayNames === 'function' ? new Intl.DisplayNames(['en'], { type: 'region' }) : null

// Turns a stored country code such as US, UK or EU into a readable name
export function countryName(code) {
  const upper = String(code ?? '').toUpperCase()
  if (SPECIAL_REGIONS[upper]) return SPECIAL_REGIONS[upper]
  if (regionNames && /^[A-Z]{2}$/.test(upper)) {
    try {
      return regionNames.of(upper) ?? code
    } catch {
      return code
    }
  }
  return code
}

// US and UK first, then the rest by name
export function sortCountries(codes) {
  const rank = (code) => {
    const index = PRIORITY.indexOf(String(code).toUpperCase())
    return index === -1 ? PRIORITY.length : index
  }
  return [...codes].sort((a, b) => rank(a) - rank(b) || countryName(a).localeCompare(countryName(b)))
}

const FLAG_FILES = new Set('ae au br ca ch cn de eg es eu fr gb gh id ie in it jp ke kr kw ma mx my ng nl nz ph pl pt qa sa se sg th tr us za'.split(' '))

// Flag image for a stored country code, or null when there is none, such as Global
export function flagFor(code) {
  const lower = String(code ?? '').toLowerCase()
  const file = lower === 'uk' ? 'gb' : lower
  return FLAG_FILES.has(file) ? `/flags/${file}.svg` : null
}
