import { Link } from 'react-router-dom'
import Logo from './Logo'
import { CONTACT, LEGAL_LINKS, SERVICES } from '../data/site'
import { INDIA_PAGE_LIST } from '../data/indiaPages'
import { UK_PAGES, USA_PAGES } from '../data/marketPages'
import CountrySwitcher from './CountrySwitcher'
import Icon from './Icon'

const YEAR = new Date().getFullYear()
const hashLink = (hash) => ({ pathname: '/', hash: `#${hash}` })

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container foot">
        <div>
          <Logo />
          <p>Websites, web apps, mobile apps, UI/UX and digital marketing.</p>
          <ul className="foot__contact">
            <li><Icon name="mail" size={16} /> <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><Icon name="call" size={16} /> <a href={CONTACT.phoneHref}>{CONTACT.phone}</a></li>
            <li><Icon name="pin" size={16} /> {CONTACT.address}</li>
            {CONTACT.linkedin && (
              <li><Icon name="link" size={16} /> <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            )}
          </ul>
        </div>
        <div>
          <h4>Services</h4>
          {SERVICES.map((svc) => (
            <Link key={svc.slug} to={`/services/${svc.slug}`}>{svc.title}</Link>
          ))}
        </div>
        <div>
          <h4>Company</h4>
          <Link to={hashLink('about')}>About</Link>
          <Link to={hashLink('portfolio')}>Portfolio</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/audit">Free Audit</Link>
          <Link to="/blogs">Blog</Link>
          <Link to={hashLink('contact')}>Contact</Link>
          <Link to="/usa">USA</Link>
          <Link to="/uk">UK</Link>
          <Link to="/india">India</Link>
        </div>
        <div>
          <h4>Legal</h4>
          {LEGAL_LINKS.map((l) => (
            <Link key={l.to} to={l.to}>{l.label}</Link>
          ))}
          <h4 style={{ marginTop: 24 }}>India Solutions</h4>
          {INDIA_PAGE_LIST.map((p) => (
            <Link key={p.slug} to={p.path}>{p.navLabel}</Link>
          ))}
        </div>
      </div>
      <div className="container foot-regions">
        <div>
          <h4>UK Solutions</h4>
          <div className="foot-regions__links">
            {UK_PAGES.map((p) => (
              <Link key={p.slug} to={p.path}>{p.navLabel}</Link>
            ))}
          </div>
        </div>
        <div>
          <h4>USA Solutions</h4>
          <div className="foot-regions__links">
            {USA_PAGES.map((p) => (
              <Link key={p.slug} to={p.path}>{p.navLabel}</Link>
            ))}
          </div>
        </div>
      </div>
      <div className="container copy">
        <CountrySwitcher id="country-switch-footer" />
        <p>© {YEAR} THV Technologies. All rights reserved.</p>
      </div>
    </footer>
  )
}
