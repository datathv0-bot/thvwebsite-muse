// Prerender head tags + H1 fallback for every route, after `vite build`.
// Google gets a unique title/meta/canonical/H1 per page in server HTML,
// instead of one generic SPA shell. React still loads and replaces #root.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { BLOGS } from './src/data/blogs.js'
import { legalPages } from './src/data/legal.js'
import { SERVICE_DETAILS } from './src/data/services.js'

const SITE = 'https://thvtechnologies.com'
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const clip = (s, n = 155) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s)

const routes = [
  { path: '/', title: 'Websites & Local SEO for US Home Services | THV Technologies',
    desc: 'THV Technologies builds custom websites and local SEO for US home-service and dental businesses. Published USD pricing from $799. Get a free audit.',
    h1: 'High-converting websites & local SEO for US home-service pros, built to book more calls' },
  { path: '/pricing', title: 'Website & Local SEO Pricing (USD) | THV Technologies',
    desc: 'Published USD pricing: websites from $799, growth websites $1,499, local SEO and care plans. No hidden quotes. Get a free audit before you decide.',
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
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${esc(r.title)}</title>`)
    .replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${esc(r.desc)}" />`)
    .replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${esc(r.title)}" />`)
    .replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${esc(r.desc)}" />`)
    .replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${url}" />`)
    .replace('<div id="root"></div>', `<div id="root"><h1>${esc(r.h1)}</h1><p>${esc(r.desc)}</p></div>`)
  const out = r.path === '/' ? 'dist/index.html' : join('dist', r.path.slice(1), 'index.html')
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
}
console.log(`Prerendered head tags + H1 for ${routes.length} routes`)
