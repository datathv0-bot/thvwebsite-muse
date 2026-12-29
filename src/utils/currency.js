// Fixed country pricing — no live-rate conversion.
// India: old prices decided by Dawied. USA: USD. UK: GBP. Others: USD.
export const REGIONS = {
  IN: { countryCode: 'IN', label: 'India', currency: 'INR', symbol: '₹' },
  US: { countryCode: 'US', label: 'USA', currency: 'USD', symbol: '$' },
  GB: { countryCode: 'GB', label: 'UK', currency: 'GBP', symbol: '£' },
}

export const FIXED_PRICES = {
  IN: { starter: '₹9,999', growth: '₹19,999', localSeo: '₹7,999/mo', custom: '₹49,999' },
  US: { starter: '$799', growth: '$1,499', localSeo: '$499/mo', custom: '$2,500' },
  GB: { starter: '£649', growth: '£1,199', localSeo: '£399/mo', custom: '£1,999' },
}

const USD_TO_KEY = { 799: 'starter', 1499: 'growth', 499: 'localSeo', 2500: 'custom' }

export function resolveRegion(countryCode) {
  const code = String(countryCode || '').toUpperCase()
  if (code === 'IN') return 'IN'
  if (code === 'GB' || code === 'UK') return 'GB'
  return 'US'
}

export function priceForRegion(region, key) {
  return (FIXED_PRICES[region] || FIXED_PRICES.US)[key] || 'Custom'
}

export function formatRegionalPrice(region, usdAmount) {
  const key = USD_TO_KEY[usdAmount]
  if (key) return priceForRegion(region, key)
  return `$${Number(usdAmount).toLocaleString('en-US')}`
}

/** Country detection via the Cloudflare Worker edge endpoint (/api/geo).
 *  Falls back safely to US/USD in local dev or if unavailable. */
export async function fetchGeoInfo(signal) {
  try {
    const res = await fetch('/api/geo', { signal, cache: 'no-store' })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const d = await res.json()
    return { countryCode: String(d?.country || 'US').toUpperCase() }
  } catch {
    return { countryCode: 'US' }
  }
}
