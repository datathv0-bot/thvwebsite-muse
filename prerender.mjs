// Prerender head tags + H1 fallback for every route, after `vite build`.
// Google gets a unique title/meta/canonical/H1 per page in server HTML,
// instead of one generic SPA shell. React still loads and replaces #root.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { BLOGS } from './src/data/blogs.js'
import { legalPages } from './src/data/legal.js'
import { SERVICE_DETAILS } from './src/data/services.js'
import { COUNTRIES } from './src/data/countries.js'
import { INDIA_PAGE_LIST } from './src/data/indiaPages.js'
import { MARKET_PAGE_LIST } from './src/data/marketPages.js'

const SITE = 'https://thvtechnologies.com'
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const clip = (s, n = 155) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s)

const routes = [
  { path: '/', title: 'Websites & Local SEO for US Home Services | THV Technologies',
    desc: 'THV Technologies builds custom websites and local SEO for US home-service and dental businesses. Published USD pricing from $299 starting. Get a free audit.',
    h1: 'High-converting websites & local SEO for US home-service pros, built to book more calls' },
  { path: '/pricing', title: 'Website & Local SEO Pricing (USD) | THV Technologies',
    desc: 'Published USD starting pricing: Starter website $299 starting, Growth website $999 starting, E-commerce $1,499 starting, Local SEO $499/month starting.',
    h1: 'Simple USD Pricing for Websites & Local SEO' },
  { path: '/audit', title: 'Free Website & Local SEO Audit | THV Technologies',
    desc: 'Get a free website and local SEO audit for your home-service or dental business. See what is costing you calls on Google Maps and what to fix first.',
    h1: 'Free Website & Local SEO Audit' },
  { path: '/blogs', title: 'Local SEO & Website Tips for Contractors | THV Blog',
    desc: 'Practical local SEO and website tips for HVAC, plumbing, roofing and dental businesses: Google Maps, reviews, service pages and booking more calls.',
    h1: 'Local SEO & Website Tips for Contractors' },
  { path: '/case-studies/debtease-relief', title: 'DebtEase Relief Case Study | THV Technologies',
    desc: 'How THV Technologies built the DebtEase Relief website for a US audience: structure, trust sections and conversion-focused pages.',
    h1: 'DebtEase Relief Case Study' },
  ...Object.values(COUNTRIES).map((c) => ({ path: c.path, title: c.title, desc: c.desc, h1: c.h1, country: c })),
  ...INDIA_PAGE_LIST.map((p) => ({ path: p.path, title: p.title, desc: clip(p.desc), h1: p.h1, indiaPage: p })),
  ...MARKET_PAGE_LIST.map((p) => ({ path: p.path, title: p.title, desc: clip(p.desc), h1: p.h1, marketPage: p })),
  ...Object.values(SERVICE_DETAILS).map((s) => ({
    path: `/services/${s.slug}`,
    title: s.title.includes('Services') ? `${s.title} | THV Technologies` : `${s.title} Services | THV Technologies`,
    desc: clip(s.tagline || s.description || ''),
    h1: s.title,
  })),
  ...BLOGS.map((b) => ({
    path: `/blogs/${b.slug}`,
    title: b.metaTitle || b.title,
    desc: clip(b.metaDescription || b.excerpt || ''),
    h1: b.title,
  })),
  { path: '/404', title: 'Page Not Found | THV Technologies',
    desc: 'The page you are looking for does not exist or has moved. Explore THV Technologies websites and local SEO services.',
    h1: 'Page not found' },
  ...Object.entries(legalPages).map(([slug, page]) => ({
    path: `/${slug}`,
    title: `${page.title} | THV Technologies`,
    desc: clip(`${page.title} for THV Technologies LLP, covering website design, development and local SEO services for clients in the United States and worldwide.`),
    h1: page.title,
  })),
]

const template = readFileSync('dist/index.html', 'utf8')
for (const r of routes) {
  const url = SITE + (r.path === '/' ? '/' : r.path)
  const safeUrl = esc(url)
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${esc(r.title)}</title>`)
    .replace(/<meta\s+name="description"\s+content=".*?"\s*\/?>/, `<meta name="description" content="${esc(r.desc)}" />`)
    .replace(/<link\s+rel="canonical"\s+href=".*?"\s*\/?>/, `<link rel="canonical" href="${safeUrl}" />`)
    .replace(/<meta\s+property="og:title"\s+content=".*?"\s*\/?>/, `<meta property="og:title" content="${esc(r.title)}" />`)
    .replace(/<meta\s+property="og:description"\s+content=".*?"\s*\/?>/, `<meta property="og:description" content="${esc(r.desc)}" />`)
    .replace(/<meta\s+property="og:url"\s+content=".*?"\s*\/?>/, `<meta property="og:url" content="${safeUrl}" />`)
    .replace('<div id="root"></div>', `<div id="root"><noscript><div style="padding:120px 20px;max-width:760px;margin:0 auto"><h1>${esc(r.h1)}</h1><p>${esc(r.desc)}</p></div></noscript></div>`)
  if (r.country) {
    const alternates = [...Object.values(COUNTRIES), { hreflang: 'x-default', path: '/' }]
      .map((x) => `<link rel="alternate" data-country-hreflang="true" hreflang="${esc(x.hreflang)}" href="${esc(SITE + x.path)}" />`).join('')
    const schema = JSON.stringify([
      { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'THV Technologies', url, areaServed: r.country.name, email: 'admin@thvtechnologies.com' },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: r.country.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ]).replace(/</g, '\\u003c')
    html = html.replace('</head>', `${alternates}<script type="application/ld+json" data-country-schema="true">${schema}</script></head>`)
  }
  if (r.indiaPage) {
    const schema = JSON.stringify([
      { '@context': 'https://schema.org', '@type': 'Service', name: r.indiaPage.h1, description: r.indiaPage.desc, url, areaServed: 'India', provider: { '@type': 'Organization', name: 'THV Technologies', email: 'admin@thvtechnologies.com' } },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: r.indiaPage.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ]).replace(/</g, '\\u003c')
    html = html.replace('</head>', `<script type="application/ld+json" data-india-schema="true">${schema}</script></head>`)
  }
  if (r.marketPage) {
    const schema = JSON.stringify([
      { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'THV Technologies', serviceType: r.marketPage.h1, description: r.marketPage.desc, url, areaServed: r.marketPage.market === 'UK' ? 'United Kingdom' : 'United States', email: 'admin@thvtechnologies.com' },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: r.marketPage.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ]).replace(/</g, '\\u003c')
    html = html.replace('</head>', `<script type="application/ld+json" data-market-schema="true">${schema}</script></head>`)
  }
  const out = r.path === '/' ? 'dist/index.html' : join('dist', r.path.slice(1), 'index.html')
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
}
console.log(`Prerendered head tags + H1 for ${routes.length} routes`)
