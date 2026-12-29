import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CurrencyContext } from '../hooks/useCurrency'
import { fetchGeoInfo, formatRegionalPrice, priceForRegion, REGIONS, resolveRegion } from '../utils/currency'

const STORAGE_KEY = 'thv-country'

function storedRegion() {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY)
    return v && REGIONS[v] ? v : null
  } catch {
    return null
  }
}

export function CurrencyProvider({ children }) {
  const [region, setRegion] = useState(() => storedRegion() || 'US')
  const [loading, setLoading] = useState(() => !storedRegion())
  const manualRef = useRef(Boolean(storedRegion()))

  useEffect(() => {
    if (manualRef.current) return
    const controller = new AbortController()
    let active = true
    fetchGeoInfo(controller.signal).then((geo) => {
      if (!active) return
      if (!manualRef.current) setRegion(resolveRegion(geo.countryCode))
      setLoading(false)
    })
    return () => { active = false; controller.abort() }
  }, [])

  const setCountry = useCallback((code) => {
    const next = resolveRegion(code)
    manualRef.current = true
    setRegion(next)
    try { window.localStorage.setItem(STORAGE_KEY, next) } catch { /* ignore */ }
  }, [])

  const priceFor = useCallback((key) => priceForRegion(region, key), [region])
  const formatFromUsd = useCallback((amount) => formatRegionalPrice(region, amount), [region])

  const value = useMemo(() => ({
    region,
    countryCode: region,
    currency: REGIONS[region].currency,
    loading,
    setCountry,
    priceFor,
    formatFromUsd,
  }), [region, loading, setCountry, priceFor, formatFromUsd])

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
}
