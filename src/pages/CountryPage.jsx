import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { COUNTRIES } from '../data/countries'
import { INDIA_PAGE_LIST } from '../data/indiaPages'
import { UK_PAGES, USA_PAGES } from '../data/marketPages'

export default function CountryPage({ code }) {
  const c = COUNTRIES[code]
  const specialistPages = code === 'india' ? INDIA_PAGE_LIST : code === 'uk' ? UK_PAGES : code === 'usa' ? USA_PAGES : []

  useEffect(() => {
    document.title = c.title
    const setMeta = (selector, attr, value, name) => {
      let el = document.head.querySelector(selector)
      if (!el) {
        el = document.createElement('meta')
        if (name) el.name = name
        document.head.appendChild(el)
      }
      el.setAttribute(attr, value)
    }
    setMeta('meta[name="description"]', 'content', c.desc, 'description')
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical) }
    canonical.href = `https://thvtechnologies.com${c.path}`
    document.head.querySelectorAll('link[data-country-hreflang]').forEach((el) => el.remove())
    ;[...Object.values(COUNTRIES), { hreflang: 'x-default', path: '/' }].forEach((x) => {
      const link = document.createElement('link')
      link.rel = 'alternate'; link.hreflang = x.hreflang
      link.href = `https://thvtechnologies.com${x.path}`
      link.dataset.countryHreflang = 'true'
      document.head.appendChild(link)
    })
    document.head.querySelectorAll('script[data-country-schema]').forEach((el) => el.remove())
    const schema = document.createElement('script')
    schema.type = 'application/ld+json'; schema.dataset.countrySchema = 'true'
    schema.textContent = JSON.stringify([
      { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'THV Technologies', url: `https://thvtechnologies.com${c.path}`, areaServed: c.name, email: 'admin@thvtechnologies.com' },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: c.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ])
    document.head.appendChild(schema)
    return () => {
      document.head.querySelectorAll('link[data-country-hreflang]').forEach((el) => el.remove())
      document.head.querySelectorAll('script[data-country-schema]').forEach((el) => el.remove())
    }
  }, [c])

  return (
    <main style={{ paddingTop: 90 }}>
      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <span className="eyebrow">THV Technologies · {c.name}</span>
          <h1>{c.h1}</h1>
          <p style={{ color: 'var(--mute)', margin: '16px 0 24px', fontSize: '1.1rem' }}>{c.lead}</p>
          <Link to="/audit" className="btn">Get a Free Audit</Link>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="Services" title={c.angle} text="Website design and local SEO planned together, so visitors can find you and contact you without friction." />
          <div className="cards three">
            {c.points.map(([title, text]) => (
              <Reveal as="article" className="card" key={title}><h3>{title}</h3><p>{text}</p></Reveal>
            ))}
          </div>
          <p style={{ marginTop: 24 }}>
            Explore our <Link to="/services/website-design">Website Design</Link> and <Link to="/services/local-seo">Local SEO</Link> services in detail.
          </p>
        </div>
      </section>

      {specialistPages.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead
              eyebrow={`${c.name} Specialist Pages`}
              title={`Dedicated solutions for ${c.name} businesses`}
              text={code === 'india'
                ? 'Explore service-specific packages built for Google Maps visibility, reviews and WhatsApp enquiries across India.'
                : code === 'uk'
                  ? 'Explore British English landing pages built for UK private practices, clinics and trades.'
                  : 'Explore dedicated landing pages built for US dental practices and home-service contractors.'}
            />
            <div className="india-included-grid">
              {specialistPages.map((item) => (
                <Reveal as={Link} to={item.path} className="card card--link" key={item.slug}>
                  <div className="ico" aria-hidden="true"><Icon name={item.icon} /></div>
                  <h3>{item.navLabel}</h3>
                  <p>{item.pricingLine}</p>
                  <span className="card__more">View details <span aria-hidden="true">→</span></span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={specialistPages.length > 0 ? 'section alt' : 'section'}>
        <div className="container">
          <SectionHead eyebrow="Pricing" title={`${c.name} pricing, published upfront`} text="No hidden quotes. Final scope is confirmed before work begins." />
          <div className="cards three">
            {c.pricing.map(([name, price, cadence]) => (
              <Reveal as="article" className="card plan" key={name}>
                <h3>{name}</h3>
                <p className="price" style={{ fontSize: '2rem', fontWeight: 700, margin: '8px 0 4px' }}>{price} <small style={{ fontSize: '.85rem', color: 'var(--mute)' }}>/ {cadence}</small></p>
                <Link to="/audit" className="btn">Get a Free Audit</Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={specialistPages.length > 0 ? 'section' : 'section alt'}>
        <div className="container" style={{ maxWidth: 900 }}>
          <SectionHead eyebrow="Cities" title={`Areas we focus on in ${c.name}`} text={c.cityText} />
          <div className="tags">{c.cities.map((city) => <i key={city}>{city}</i>)}</div>
          <h2 style={{ marginTop: 40 }}>Useful reading</h2>
          <ul className="ticks">
            {c.blogs.map(([slug, label]) => <li key={slug}><Link to={`/blogs/${slug}`}>{label}</Link></li>)}
          </ul>
        </div>
      </section>

      <section className={specialistPages.length > 0 ? 'section alt' : 'section'}>
        <div className="container" style={{ maxWidth: 820 }}>
          <SectionHead eyebrow="FAQ" title={`Questions from ${c.name} businesses`} />
          {c.faqs.map(([q, a]) => (
            <Reveal as="article" className="card" key={q} style={{ marginBottom: 16 }}><h3>{q}</h3><p>{a}</p></Reveal>
          ))}
          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <Link to="/audit" className="btn">Get a Free Audit</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
