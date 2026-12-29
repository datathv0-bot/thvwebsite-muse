import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import NotFound from './NotFound'
import usePageTitle from '../hooks/usePageTitle'
import { CONTACT } from '../data/site'
import { INDIA_PAGES, INDIA_PAGE_LIST } from '../data/indiaPages'

export default function IndiaLandingPage({ slug }) {
  const page = INDIA_PAGES[slug]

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

    document.head.querySelectorAll('script[data-india-schema]').forEach((el) => el.remove())
    const schema = document.createElement('script')
    schema.type = 'application/ld+json'
    schema.dataset.indiaSchema = 'true'
    schema.textContent = JSON.stringify([
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: page.h1,
        description: page.desc,
        url,
        areaServed: 'India',
        provider: { '@type': 'Organization', name: 'THV Technologies', email: CONTACT.email },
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
      document.head.querySelectorAll('script[data-india-schema]').forEach((el) => el.remove())
    }
  }, [page])

  if (!page) return <NotFound />

  const waHref = `${CONTACT.whatsapp}?text=${encodeURIComponent(page.whatsappMessage)}`
  const related = INDIA_PAGE_LIST.filter((p) => p.slug !== page.slug)
  const priceGridClass = page.pricing.length === 1 ? 'cards' : page.pricing.length === 2 ? 'cards works' : 'cards three'

  return (
    <main className="svc-page">
      <section className="section svc-hero">
        <div className="container">
          <nav className="svc-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/india">India</Link>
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
                <a className="btn" href={waHref} target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
                <Link className="btn btn--ghost" to="/audit">Book a Free Audit</Link>
                <Link className="btn btn--ghost" to="/india">India Overview</Link>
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
            eyebrow="What's Included"
            title={`Included in ${page.navLabel}`}
            text="Clear deliverables planned around Google Maps visibility, customer trust and WhatsApp enquiries."
          />
          <div className="india-included-grid">
            {page.included.map((item) => (
              <Reveal as="article" className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="India Pricing"
            title="Transparent INR pricing"
            text={page.pricingLine}
          />
          <div className={priceGridClass} style={page.pricing.length === 1 ? { gridTemplateColumns: 'minmax(0, 520px)', justifyContent: 'center' } : undefined}>
            {page.pricing.map((p) => (
              <Reveal as="article" className={`card plan${p.featured ? ' featured' : ''}`} key={p.name}>
                {p.featured && <span className="badge">Recommended</span>}
                <h3>{p.name}</h3>
                <p
                  className="price"
                  style={{
                    fontSize: '2rem',
                    fontWeight: 700,
                    margin: '8px 0 4px',
                    fontFamily: '"Space Grotesk", Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  {p.prefix && <small style={{ fontSize: '.85rem', fontWeight: 500, color: 'var(--mute)', marginRight: 6 }}>{p.prefix}</small>}
                  {p.price}{' '}
                  <small style={{ fontSize: '.85rem', fontWeight: 500, color: 'var(--mute)' }}>/ {p.cadence}</small>
                </p>
                <p className="tagline" style={{ marginBottom: 20 }}>{p.tagline}</p>
                <a className={`btn${p.featured ? '' : ' btn--ghost'}`} href={waHref} target="_blank" rel="noopener noreferrer">
                  Get Started on WhatsApp
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container narrow">
          <SectionHead eyebrow="FAQ" title="Common questions" />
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
            eyebrow="Explore More"
            title="More India marketing & website solutions"
            text="Combine website design, local SEO and Google Business Profile upkeep for stronger nearby visibility."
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
          <h2>Ready to grow enquiries across India?</h2>
          <p>Message us on WhatsApp or request a free 15-minute website &amp; Google Maps audit.</p>
          <div className="svc-cta__actions">
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn--light">
              Chat on WhatsApp
            </a>
            <Link to="/audit" className="btn svc-cta__ghost">Book a Free Audit</Link>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
