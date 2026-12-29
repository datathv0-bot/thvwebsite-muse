// Regional starting prices — every published price is a starting price.
// India: ₹ (INR) · USA & all other countries: $ (USD) · UK: £ (GBP).
export const REGIONS = {
  IN: { countryCode: 'IN', label: 'India', currency: 'INR', symbol: '₹' },
  US: { countryCode: 'US', label: 'USA', currency: 'USD', symbol: '$' },
  GB: { countryCode: 'GB', label: 'UK', currency: 'GBP', symbol: '£' },
}

export const FIXED_PRICES = {
  IN: {
    landing: '₹4,999 starting',
    business: '₹9,999 starting',
    ecommerce: '₹19,999 starting',
    localSeo: '₹7,999/month starting',
    growth: '₹12,999/month starting',
    ads: '₹9,999/month starting',
  },
  US: {
    starter: '$299 starting',
    growth: '$999 starting',
    ecommerce: '$1,499 starting',
    care: '$79/month starting',
    localSeo: '$499/month starting',
    retainer: '$799/month starting',
    ads: '$399/month starting',
  },
  GB: {
    starter: '£249 starting',
    growth: '£799 starting',
    localSeo: '£199/month starting',
    retainer: '£699/month starting',
    ads: '£399/month starting',
  },
}

export const REGIONAL_PLANS = {
  IN: [
    {
      name: 'Landing page',
      price: '₹4,999 starting',
      cadence: 'one-time',
      tagline: 'Focused single-page site built for fast mobile browsing and WhatsApp enquiries.',
      cta: 'Book Free Audit',
      to: '/audit',
      ghost: true,
      features: [
        'Mobile-first single landing page',
        'One-tap WhatsApp & call buttons',
        'Services & enquiry form setup',
        'Domain cost separate (transferred after full payment)',
      ],
    },
    {
      name: 'Business website',
      price: '₹9,999 starting',
      cadence: 'one-time',
      tagline: 'Multi-page website for clinics and local businesses turning searchers into enquiries.',
      cta: 'Book Free Audit',
      to: '/audit',
      featured: true,
      features: [
        'Services, pricing guidance & timings sections',
        'Mobile-first UI + WhatsApp booking buttons',
        'Google-ready on-page setup',
        'Domain cost separate (transferred after full payment)',
      ],
    },
    {
      name: 'E-commerce',
      price: '₹19,999 starting',
      cadence: 'one-time',
      tagline: 'Online store setup ready for mobile shoppers and order management.',
      cta: 'Book Free Audit',
      to: '/audit',
      ghost: true,
      features: [
        'Product catalog & category pages',
        'Cart & checkout flow integration',
        'Mobile-responsive storefront',
        'Domain cost separate (transferred after full payment)',
      ],
    },
    {
      name: 'Local SEO',
      price: '₹7,999/month starting',
      cadence: 'monthly',
      tagline: 'Keep your Google Business Profile, reviews and local listings active and accurate.',
      cta: 'Book Free Audit',
      to: '/audit',
      ghost: true,
      features: [
        'Google Business Profile optimisation',
        'Policy-compliant review workflow',
        'Local citations & monthly reporting',
        'No ranking guarantee; paid monthly in advance',
      ],
    },
    {
      name: 'Growth',
      price: '₹12,999/month starting',
      cadence: 'monthly',
      tagline: 'Expanded local SEO with area pages and ongoing visibility improvements.',
      cta: 'Talk to Us',
      to: { pathname: '/', hash: '#contact' },
      ghost: true,
      features: [
        'Ongoing Local SEO & profile updates',
        'Service & neighbourhood area pages',
        'Monthly progress & action reporting',
        'No ranking guarantee; paid monthly in advance',
      ],
    },
    {
      name: 'Ads management',
      price: '₹9,999/month starting',
      cadence: 'ad budget separate',
      tagline: 'Paid campaign setup and management on Google or Meta. Ad spend paid directly to the platform.',
      cta: 'Talk to Us',
      to: { pathname: '/', hash: '#contact' },
      ghost: true,
      features: [
        'Campaign setup & ongoing management',
        'Ad budget is separate (paid directly to platform)',
        'Performance tracking & monthly reporting',
        'No guaranteed leads, calls or sales',
      ],
    },
  ],
  US: [
    {
      name: 'Starter website',
      price: '$299 starting',
      cadence: 'one-time',
      tagline: 'Clean, mobile-first website for local service pros getting started online.',
      cta: 'Book Free Audit',
      to: '/audit',
      ghost: true,
      features: [
        'Mobile-first conversion layout',
        'Click-to-call & lead capture form',
        'Google-ready on-page setup',
        'Domain cost separate (transferred after full payment)',
      ],
    },
    {
      name: 'Growth website',
      price: '$999 starting',
      cadence: 'one-time',
      tagline: 'Multi-page website built to scale local SEO, trust and booked calls.',
      cta: 'Book Free Audit',
      to: '/audit',
      featured: true,
      features: [
        'Service & service-area pages',
        'Booking / contact flow & speed tuning',
        'On-page SEO & analytics setup',
        'Domain cost separate (transferred after full payment)',
      ],
    },
    {
      name: 'E-commerce',
      price: '$1,499 starting',
      cadence: 'one-time',
      tagline: 'Responsive online store built for product browsing and checkout.',
      cta: 'Book Free Audit',
      to: '/audit',
      ghost: true,
      features: [
        'Product catalog & cart flow',
        'Checkout & payment gateway integration',
        'Mobile-first shopping experience',
        'Domain cost separate (transferred after full payment)',
      ],
    },
    {
      name: 'Website care',
      price: '$79/month starting',
      cadence: 'monthly',
      tagline: 'Ongoing updates, checks and light maintenance after launch.',
      cta: 'Talk to Us',
      to: { pathname: '/', hash: '#contact' },
      ghost: true,
      features: [
        'Routine updates & health checks',
        'Security & uptime monitoring',
        'Minor text/image edits as scoped',
        'Paid monthly in advance',
      ],
    },
    {
      name: 'Local SEO',
      price: '$499/month starting',
      cadence: 'monthly',
      tagline: 'Google Business Profile optimisation, area pages, reviews and local citations.',
      cta: 'Book Free Audit',
      to: '/audit',
      ghost: true,
      features: [
        'Google Business Profile management',
        'Service-area pages & local citations',
        'Review workflow & monthly reporting',
        'No ranking guarantee; paid monthly in advance',
      ],
    },
    {
      name: 'Growth retainer',
      price: '$799/month starting',
      cadence: 'monthly',
      tagline: 'Ongoing local SEO, landing pages and continuous website improvements.',
      cta: 'Talk to Us',
      to: { pathname: '/', hash: '#contact' },
      ghost: true,
      features: [
        'Ongoing Local SEO & page updates',
        'Conversion tweaks & landing pages',
        'Regular reporting & check-ins',
        'Paid monthly in advance',
      ],
    },
    {
      name: 'Ads management',
      price: '$399/month starting',
      cadence: 'or 15% · ad budget separate',
      tagline: 'Google or Meta campaign management. Ad spend is paid directly to the ad platform.',
      cta: 'Talk to Us',
      to: { pathname: '/', hash: '#contact' },
      ghost: true,
      features: [
        '$399/month starting or 15% of ad spend',
        'Ad budget is separate (paid directly to platform)',
        'Setup, monitoring & reporting',
        'No guaranteed leads, calls or sales',
      ],
    },
  ],
  GB: [
    {
      name: 'Starter website',
      price: '£249 starting',
      cadence: 'one-time',
      tagline: 'Clear, mobile-first website for UK trades and dental practices.',
      cta: 'Book Free Audit',
      to: '/audit',
      ghost: true,
      features: [
        'Mobile-first British English layout',
        'Click-to-call & enquiry form',
        'Google-ready on-page setup',
        'Domain cost separate (transferred after full payment)',
      ],
    },
    {
      name: 'Growth website',
      price: '£799 starting',
      cadence: 'one-time',
      tagline: 'Multi-page website covering services, towns and patient/customer enquiries.',
      cta: 'Book Free Audit',
      to: '/audit',
      featured: true,
      features: [
        'Service & town/borough area pages',
        'Enquiry & booking flow integration',
        'On-page SEO & speed tuning',
        'Domain cost separate (transferred after full payment)',
      ],
    },
    {
      name: 'Local SEO',
      price: '£199/month starting',
      cadence: 'monthly',
      tagline: 'Google Business Profile upkeep, reviews, citations and local visibility.',
      cta: 'Book Free Audit',
      to: '/audit',
      ghost: true,
      features: [
        'Google Business Profile optimisation',
        'Review workflow & local citations',
        'Monthly progress reporting',
        'No ranking guarantee; paid monthly in advance',
      ],
    },
    {
      name: 'Growth retainer',
      price: '£699/month starting',
      cadence: 'monthly',
      tagline: 'Ongoing local SEO, landing pages and website improvements.',
      cta: 'Talk to Us',
      to: { pathname: '/', hash: '#contact' },
      ghost: true,
      features: [
        'Ongoing Local SEO & area content',
        'Conversion & site updates',
        'Regular reporting & check-ins',
        'Paid monthly in advance',
      ],
    },
    {
      name: 'Ads management',
      price: '£399/month starting',
      cadence: 'ad budget separate',
      tagline: 'Google or Meta campaign management. Ad spend is paid directly to the ad platform.',
      cta: 'Talk to Us',
      to: { pathname: '/', hash: '#contact' },
      ghost: true,
      features: [
        'Campaign setup & ongoing management',
        'Ad budget is separate (paid directly to platform)',
        'Performance tracking & monthly reporting',
        'No guaranteed leads, calls or sales',
      ],
    },
  ],
}

export function resolveRegion(countryCode) {
  const code = String(countryCode || '').toUpperCase()
  if (code === 'IN') return 'IN'
  if (code === 'GB' || code === 'UK') return 'GB'
  return 'US'
}

export function priceForRegion(region, key) {
  const table = FIXED_PRICES[region] || FIXED_PRICES.US
  return table[key] || 'Custom quote'
}

export function formatRegionalPrice(region, usdAmount) {
  const map = {
    299: 'starter',
    999: 'growth',
    1499: 'ecommerce',
    79: 'care',
    499: 'localSeo',
    799: 'retainer',
    399: 'ads',
  }
  const key = map[usdAmount]
  if (key) return priceForRegion(region, key)
  return `$${Number(usdAmount).toLocaleString('en-US')} starting`
}

export function budgetOptionsForRegion(region) {
  if (region === 'IN') {
    return [
      { value: 'landing', label: '₹4,999 starting – Landing page' },
      { value: 'business', label: '₹9,999 starting – Business website' },
      { value: 'ecommerce', label: '₹19,999 starting – E-commerce' },
      { value: 'localSeo', label: '₹7,999/month starting – Local SEO' },
      { value: 'growth', label: '₹12,999/month starting – Growth' },
      { value: 'ads', label: '₹9,999/month starting – Ads management (ad budget separate)' },
      { value: 'unsure', label: 'Not sure yet — start with Free Audit' },
    ]
  }
  if (region === 'GB') {
    return [
      { value: 'starter', label: '£249 starting – Starter website' },
      { value: 'growth', label: '£799 starting – Growth website' },
      { value: 'localSeo', label: '£199/month starting – Local SEO' },
      { value: 'retainer', label: '£699/month starting – Growth retainer' },
      { value: 'ads', label: '£399/month starting – Ads management (ad budget separate)' },
      { value: 'unsure', label: 'Not sure yet — start with Free Audit' },
    ]
  }
  return [
    { value: 'starter', label: '$299 starting – Starter website' },
    { value: 'growth', label: '$999 starting – Growth website' },
    { value: 'ecommerce', label: '$1,499 starting – E-commerce' },
    { value: 'care', label: '$79/month starting – Website care' },
    { value: 'localSeo', label: '$499/month starting – Local SEO' },
    { value: 'retainer', label: '$799/month starting – Growth retainer' },
    { value: 'ads', label: '$399/month starting or 15% – Ads management (ad budget separate)' },
    { value: 'unsure', label: 'Not sure yet — start with Free Audit' },
  ]
}

export function faqCostAnswerForRegion(region) {
  if (region === 'IN') {
    return 'Landing pages are ₹4,999 starting, Business websites ₹9,999 starting, E-commerce ₹19,999 starting, Local SEO ₹7,999/month starting, Growth ₹12,999/month starting, and Ads management ₹9,999/month starting (ad budget separate). All prices are starting prices; the final quote is confirmed in writing after scope discussion and may be higher.'
  }
  if (region === 'GB') {
    return 'Starter websites are £249 starting, Growth websites £799 starting, Local SEO £199/month starting, Growth retainer £699/month starting, and Ads management £399/month starting (ad budget separate). All prices are starting prices; the final quote is confirmed in writing after scope discussion and may be higher.'
  }
  return 'Starter websites are $299 starting, Growth websites $999 starting, E-commerce $1,499 starting, Website care $79/month starting, Local SEO $499/month starting, Growth retainer $799/month starting, and Ads management $399/month starting or 15% (ad budget separate). All prices are starting prices; the final quote is confirmed in writing after scope discussion and may be higher.'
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
