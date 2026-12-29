import { CONTACT } from '../data/site'
import Icon from './Icon'

export default function WhatsAppButton() {
  return (
    <a className="wa" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <Icon name="chat" size={28} />
    </a>
  )
}
