// Cloudflare Worker: serves the prerendered static site from ./dist,
// detects visitor country at the edge, returns real 404s, and keeps
// the *.workers.dev preview out of search indexes.
const KNOWN_ROUTES = new Set([
  '/', '/pricing', '/audit', '/blogs', '/usa', '/uk', '/india',
  '/dental-marketing-india', '/local-seo-india', '/website-design-india',
  '/google-business-profile-optimisation-india', '/home-services-marketing-india',
  '/dental-marketing-uk', '/plumbing-heating-marketing-uk', '/local-seo-uk',
  '/aesthetics-clinic-marketing-uk', '/roofing-marketing-uk',
  '/dental-marketing-usa', '/hvac-marketing-usa', '/plumbing-marketing-usa',
  '/roofing-marketing-usa', '/local-seo-usa',
  '/case-studies/debtease-relief', '/terms', '/privacy', '/refund', '/cookies', '/disclaimer',
  '/services/website-design', '/services/local-seo', '/services/website-development',
  '/services/web-app-development', '/services/mobile-app-development', '/services/ui-ux-design',
  '/services/digital-marketing', '/services/ai-custom-software', '/services/branding-graphics',
  '/services/qa-support-maintenance',
  '/blogs/home-service-website-cost', '/blogs/hvac-local-seo-checklist',
  '/blogs/plumbing-website-design-tips', '/blogs/dental-website-design-tips',
  '/blogs/google-business-profile-optimization', '/blogs/does-my-small-business-need-a-website',
  '/blogs/how-to-get-more-google-reviews', '/blogs/wordpress-vs-wix-vs-custom-website',
  '/blogs/how-long-does-seo-take',
])

function withHeaders(response, url) {
  const headers = new Headers(response.headers)
  if (url.hostname.endsWith('.workers.dev')) {
    headers.set('X-Robots-Tag', 'noindex, nofollow')
  }
  return new Response(response.body, { status: response.status, headers })
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    if (url.pathname === '/api/geo') {
      const country = (request.cf && request.cf.country) || 'US'
      return Response.json(
        { country },
        { headers: { 'Cache-Control': 'no-store' } },
      )
    }

    // Static files (assets, images, sitemap.xml, robots.txt, favicon...)
    if (/\.[a-z0-9]+$/i.test(url.pathname)) {
      return withHeaders(await env.ASSETS.fetch(request), url)
    }

    const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : '/'
    if (path === '/blog') {
      return Response.redirect(new URL('/blogs', url), 301)
    }

    if (KNOWN_ROUTES.has(path)) {
      const assetUrl = new URL(path === '/' ? '/index.html' : `${path}/index.html`, url)
      const res = await env.ASSETS.fetch(new Request(assetUrl, request))
      return withHeaders(res, url)
    }

    const notFound = await env.ASSETS.fetch(new Request(new URL('/404/index.html', url), request))
    const headers = new Headers(notFound.headers)
    if (url.hostname.endsWith('.workers.dev')) headers.set('X-Robots-Tag', 'noindex, nofollow')
    return new Response(notFound.body, { status: 404, headers })
  },
}
