// Public Binance market data for the website marketplace, no key needed
const BASE = 'https://api.binance.com/api/v3'

async function getJson(url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error('Could not load market data')
  return response.json()
}

export function getTickers(symbols, signal) {
  return getJson(`${BASE}/ticker/24hr?symbols=${encodeURIComponent(JSON.stringify(symbols))}`, signal)
}

// closing prices of the last 24 hourly candles
export async function getHourlyCloses(symbol, signal) {
  const rows = await getJson(`${BASE}/klines?symbol=${symbol}&interval=1h&limit=24`, signal)
  return rows.map((row) => Number(row[4]))
}
