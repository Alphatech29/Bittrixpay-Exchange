import { useEffect, useState } from 'react'
import { getHourlyCloses, getTickers } from '../services/marketData.service'

const REFRESH_MS = 15000

// pairs quoted against USDT, an inverse pair is flipped so the coin is priced in dollars
function buildPair(coin) {
  return coin.pair ?? `${coin.symbol}USDT`
}

function normalise(coin, ticker) {
  const flip = (value) => (coin.inverse ? 1 / Number(value) : Number(value))
  const last = flip(ticker.lastPrice)
  const open = flip(ticker.openPrice)
  return {
    price: last,
    change: open ? ((last - open) / open) * 100 : 0,
    high: coin.inverse ? 1 / Number(ticker.lowPrice) : Number(ticker.highPrice),
    low: coin.inverse ? 1 / Number(ticker.highPrice) : Number(ticker.lowPrice),
    volume: Number(ticker.quoteVolume),
  }
}

// Live prices, 24h stats and a 24h trend line for each coin, refreshed every 15 seconds
export function useMarketData(coins) {
  const [stats, setStats] = useState({})
  const [series, setSeries] = useState({})
  const [state, setState] = useState('loading')
  const [updatedAt, setUpdatedAt] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const pairs = [...new Set(coins.map(buildPair))]

    const loadTickers = () =>
      getTickers(pairs, controller.signal)
        .then((tickers) => {
          const next = {}
          coins.forEach((coin) => {
            const ticker = tickers.find((item) => item.symbol === buildPair(coin))
            if (ticker) next[coin.symbol] = normalise(coin, ticker)
          })
          setStats(next)
          setUpdatedAt(new Date())
          setState('ready')
        })
        .catch((error) => {
          if (error.name !== 'AbortError') setState((current) => (current === 'ready' ? current : 'error'))
        })

    loadTickers()
    const timer = setInterval(loadTickers, REFRESH_MS)

    coins.forEach((coin) => {
      getHourlyCloses(buildPair(coin), controller.signal)
        .then((closes) => {
          const values = coin.inverse ? closes.map((value) => 1 / value) : closes
          setSeries((current) => ({ ...current, [coin.symbol]: values }))
        })
        .catch(() => {})
    })

    return () => {
      controller.abort()
      clearInterval(timer)
    }
  }, [coins])

  return { stats, series, state, updatedAt }
}
