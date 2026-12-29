import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import { INDUSTRIES } from '../../data/site'
import Icon from '../Icon'

export default function Industries() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="Industries" title="Experience across sectors" />
        <Reveal className="chips">
          {INDUSTRIES.map((i) => (
            <span key={i.label}><Icon name={i.icon} size={16} /> {i.label}</span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
