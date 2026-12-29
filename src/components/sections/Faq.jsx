import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import { FAQS } from '../../data/site'
import { useCurrency } from '../../hooks/useCurrency'
import { faqCostAnswerForRegion } from '../../utils/currency'

export default function Faq() {
  const { region } = useCurrency()
  return (
    <section className="section" id="faq">
      <div className="container narrow">
        <SectionHead eyebrow="FAQ" title="Frequently asked questions" />
        {FAQS.map((f) => (
          <Reveal as="details" key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.q === 'How much does it cost?' ? faqCostAnswerForRegion(region) : f.a}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
