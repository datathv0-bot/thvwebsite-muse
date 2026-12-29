import Reveal from './Reveal'

export default function SectionHead({ eyebrow, title, text, headingLevel = 2 }) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2'
  return (
    <Reveal className="head">
      <span className="eyebrow">{eyebrow}</span>
      <Heading>{title}</Heading>
      {text && <p>{text}</p>}
    </Reveal>
  )
}
