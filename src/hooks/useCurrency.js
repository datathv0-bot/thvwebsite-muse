import { createContext, useContext } from 'react'
import { formatRegionalPrice, priceForRegion, REGIONS } from '../utils/currency'

export const CurrencyContext = createContext({
  region: 'US',
  countryCode: 'US',
  currency: 'USD',
  loading: false,
  setCountry: () => {},
  priceFor: (key) => priceForRegion('US', key),
  formatFromUsd: (amount) => formatRegionalPrice('US', amount),
})

export { REGIONS }

export function useCurrency() {
  return useContext(CurrencyContext)
}
