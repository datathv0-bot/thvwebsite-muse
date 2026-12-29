import { Link } from 'react-router-dom'
import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import { REGIONAL_PLANS } from '../../utils/currency'
import { useCurrency } from '../../hooks/useCurrency'

function getRegionHeading(countryCode) {
  if (countryCode === 'IN') return 'Built for Indian service businesses'
  if (countryCode === 'GB') return 'Built for UK trades & dental practices'
  if (countryCode === 'US') return 'Built for US service businesses'
  return 'Built for growing service businesses'
}

export default function Pricing({ headingLevel = 2 }) {
  const { currency, countryCode, region } = useCurrency()
  const plans = REGIONAL_PLANS[region] || REGIONAL_PLANS.US

  return (
    <section className="section" id="pricing">
      <div className="container">
        <SectionHead
          headingLevel={headingLevel}
          eyebrow={`Transparent ${currency} pricing`}
          title={getRegionHeading(countryCode)}
          text={`All published ${currency} prices are starting prices. The final quote is confirmed in writing after scope discussion and may be higher.`}
        />
        <div className="india-included-grid">
          {plans.map((p) => (
            <Reveal as="article" className={`card plan${p.featured ? ' featured' : ''}`} key={p.name}>
              {p.featured && <span className="badge">Most popular</span>}
              <h3>{p.name}</h3>
              <p className="price" style={{ fontSize: '1.75rem', fontWeight: 700, margin: '8px 0 4px', fontFamily: '"Space Grotesk", Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>
                {p.price} <small style={{ fontSize: '.82rem', fontWeight: 500, color: 'var(--mute)', display: 'block', marginTop: 2 }}>{p.cadence}</small>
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
          ))}
        </div>
      </div>
    </section>
  )
}
