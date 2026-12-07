import { useEffect, useState } from 'react'
import { getGiftCardRates } from '../services/giftCardRates.service'

// Live gift card rates, with state as loading, ready or error
export function useGiftCardRates() {
  const [brands, setBrands] = useState([])
  const [state, setState] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()
    getGiftCardRates(controller.signal)
      .then((result) => {
        setBrands(result)
        setState('ready')
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setState('error')
      })
    return () => controller.abort()
  }, [])

  return { brands, state }
}
