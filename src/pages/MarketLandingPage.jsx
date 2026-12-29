import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import NotFound from './NotFound'
import usePageTitle from '../hooks/usePageTitle'
import { CONTACT } from '../data/site'
import { MARKET_PAGES, MARKET_PAGE_LIST } from '../data/marketPages'

export default function MarketLandingPage({ slug }) {
  const page = MARKET_PAGES[slug]

  usePageTitle(page ? page.title : 'Page not found | THV Technologies')

  useEffect(() => {
    if (!page) return undefined

    const prevDesc = document.head.querySelector('meta[name="description"]')?.getAttribute('content')
    let meta = document.head.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', page.desc)

    const prevCanonical = document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    const url = `https://thvtechnologies.com${page.path}`
    canonical.href = url

    // Remove any existing schema (including prerendered tags sharing data-market-schema)
    document.head.querySelectorAll('script[data-market-schema]').forEach((el) => el.remove())
    const schema = document.createElement('script')
    schema.type = 'application/ld+json'
    schema.dataset.marketSchema = 'true'
    schema.textContent = JSON.stringify([
      {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'THV Technologies',
        serviceType: page.h1,
        description: page.desc,
        url,
        areaServed: page.market === 'UK' ? 'United Kingdom' : 'United States',
        email: CONTACT.email,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: page.faqs.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ])
    document.head.appendChild(schema)

    return () => {
      if (prevDesc) meta.setAttribute('content', prevDesc)
      if (prevCanonical) canonical.setAttribute('href', prevCanonical)
      document.head.querySelectorAll('script[data-market-schema]').forEach((el) => el.remove())
    }
  }, [page])

  if (!page) return <NotFound />

  const related = MARKET_PAGE_LIST.filter((p) => p.market === page.market && p.slug !== page.slug)
  const isUk = page.market === 'UK'

  return (
    <main className="svc-page" lang={page.lang}>
      <section className="section svc-hero">
        <div className="container">
          <nav className="svc-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to={page.hubPath}>{page.hubLabel}</Link>
            <span aria-hidden="true">/</span>
            <span className="svc-crumb__cur">{page.navLabel}</span>
          </nav>

          <div className="svc-hero__head">
            <div className="ico svc-hero__ico" aria-hidden="true">
              <Icon name={page.icon} size={30} />
            </div>
            <div>
              <span className="eyebrow">{page.eyebrow}</span>
              <h1>{page.h1}</h1>
              <p className="svc-hero__lead">{page.lead}</p>
              <p style={{ marginTop: 14, color: 'var(--p2)', fontWeight: 600 }}>{page.pricingLine}</p>
              <div className="svc-hero__actions">
                <Link className="btn" to="/audit">Get a Free Audit</Link>
                <Link className="btn btn--ghost" to="/services/website-design">Website Design</Link>
                <Link className="btn btn--ghost" to="/services/local-seo">Local SEO</Link>
              </div>
            </div>
          </div>

          <div className="svc-highlights">
            {page.highlights.map((item) => (
              <div className="svc-highlight" key={item.label}>
                <small>{item.label}</small>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead
            eyebrow="Services"
            title={page.servicesHeading}
            text={page.servicesIntro}
          />
          <div className="india-included-grid">
            {page.services.map((item) => (
              <Reveal as="article" className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
          <p style={{ marginTop: 28, textAlign: 'center', color: 'var(--mute)' }}>
            Explore our core{' '}
            <Link to="/services/website-design" style={{ color: 'var(--p2)', textDecoration: 'underline', textUnderlineOffset: 3 }}>
              Website Design
            </Link>{' '}
            and{' '}
            <Link to="/services/local-seo" style={{ color: 'var(--p2)', textDecoration: 'underline', textUnderlineOffset: 3 }}>
              Local SEO
            </Link>{' '}
            services in detail.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow={`${page.currency} Pricing`}
            title={`Transparent ${page.market} starting pricing`}
            text="All published prices are starting prices. The final quote is confirmed in writing after scope discussion and may be higher."
          />
          <div className="cards works">
            {page.pricing.map((p) => (
              <Reveal as="article" className={`card plan${p.featured ? ' featured' : ''}`} key={p.name}>
                {p.featured && <span className="badge">Recommended</span>}
                <h3>{p.name}</h3>
                <p
                  className="price"
                  style={{
                    fontSize: '1.75rem',
                    fontWeight: 700,
                    margin: '8px 0 4px',
                    fontFamily: '"Space Grotesk", Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  {p.price}
                  <small style={{ fontSize: '.82rem', fontWeight: 500, color: 'var(--mute)', display: 'block', marginTop: 2 }}>{p.cadence}</small>
                </p>
                <p className="tagline">{p.tagline}</p>
                <ul className="ticks">
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <Link className={`btn${p.featured ? '' : ' btn--ghost'}`} to="/audit">
                  Get a Free Audit
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container narrow">
          <SectionHead eyebrow="FAQ" title="Frequently asked questions" />
          {page.faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          <h2 style={{ marginTop: 40, fontSize: '1.4rem' }}>Useful reading</h2>
          <ul className="ticks">
            {page.blogs.map(([bSlug, label]) => (
              <li key={bSlug}><Link to={`/blogs/${bSlug}`}>{label}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow={`More ${page.market} Pages`}
            title={isUk ? 'Explore more UK marketing pages' : 'Explore more USA marketing pages'}
            text={isUk
              ? 'Built in British English for UK private practices, clinics and trades.'
              : 'Built for US dental practices and home-service contractors competing locally.'}
          />
          <div className="cards works">
            {related.map((item) => (
              <Reveal as={Link} to={item.path} className="card card--link" key={item.slug}>
                <div className="ico" aria-hidden="true"><Icon name={item.icon} /></div>
                <h3>{item.navLabel}</h3>
                <p>{item.pricingLine}</p>
                <span className="card__more">View page <span aria-hidden="true">→</span></span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <Reveal className="container">
          <h2>{page.ctaTitle}</h2>
          <p>{page.ctaText}</p>
          <div className="svc-cta__actions">
            <Link to="/audit" className="btn btn--light">Get a Free Audit</Link>
            <Link to="/services/local-seo" className="btn svc-cta__ghost">Explore Local SEO</Link>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
