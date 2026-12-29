import { Link } from 'react-router-dom'
import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import { PLANS } from '../../data/site'
import { useCurrency } from '../../hooks/useCurrency'

function getRegionHeading(countryCode) {
  if (countryCode === 'IN') return 'Built for Indian service businesses'
  if (countryCode === 'GB') return 'Built for UK trades & dental practices'
  if (countryCode === 'US') return 'Built for US service businesses'
  return 'Built for growing service businesses'
}

export default function Pricing({ headingLevel = 2 }) {
  const { currency, countryCode, formatFromUsd } = useCurrency()

  return (
    <section className="section" id="pricing">
      <div className="container">
        <SectionHead
          headingLevel={headingLevel}
          eyebrow={`Transparent ${currency} pricing`}
          title={getRegionHeading(countryCode)}
          text={`Clear, fixed-scope ${currency} packages with zero hidden fees. Start with a free 15-minute website & local SEO audit.`}
        />
        <div className="cards three">
          {PLANS.map((p) => {
            const displayPrice = p.priceUsd == null ? p.price : formatFromUsd(p.priceUsd)
            return (
              <Reveal as="article" className={`card plan${p.featured ? ' featured' : ''}`} key={p.name}>
                {p.featured && <span className="badge">Most popular</span>}
                <h3>{p.name}</h3>
                <p className="price" style={{ fontSize: '2rem', fontWeight: 700, margin: '8px 0 4px', fontFamily: '"Space Grotesk", Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>
                  {displayPrice} <small style={{ fontSize: '.85rem', fontWeight: 500, color: 'var(--mute)' }}>/ {p.cadence}</small>
                </p>
                <p className="tagline">{p.tagline}</p>
                <ul className="ticks">
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <Link to={p.to || '/audit'} className={`btn${p.ghost ? ' btn--ghost' : ''}`}>
                  {p.cta}
                </Link>
              </Reveal>
            )
          })}
        </div>
        {countryCode === 'IN' && (
          <Reveal as="article" className="card plan featured" style={{ marginTop: 28, textAlign: 'left' }}>
            <span className="badge">Limited founding offer</span>
            <h3>30-Day Ads Launch Offer</h3>
            <p className="price" style={{ fontSize: '2rem', fontWeight: 700, margin: '8px 0 4px', fontFamily: '"Space Grotesk", Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>
              ₹9,999 <small style={{ fontSize: '.85rem', fontWeight: 500, color: 'var(--mute)' }}>/ first month</small>
            </p>
            <p className="tagline">One month of ads management to launch and test your first campaign — then decide.</p>
            <ul className="ticks">
              <li>1 ad platform (Meta or Google) — 1 campaign, 2 ad sets</li>
              <li>Ads management 2–3 days a week (Mon / Wed / Fri checks &amp; optimisation)</li>
              <li>2 ad creatives included (image + copy)</li>
              <li>Weekly WhatsApp report: spend, leads and calls</li>
              <li>Ad budget is separate (client's) — minimum ₹500/day recommended</li>
              <li>Website / landing page not included — starting at ₹4,999</li>
              <li>After 30 days: normal pricing starting at ₹14,999/month</li>
              <li>100% advance for this trial offer · No sales or lead guarantee</li>
            </ul>
            <Link to="/audit" className="btn">Claim Ads Offer</Link>
          </Reveal>
        )}
      </div>
    </section>
  )
}
