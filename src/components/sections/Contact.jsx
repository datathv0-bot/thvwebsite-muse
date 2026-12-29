import { useMemo, useState } from 'react'
import Reveal from '../Reveal'
import { CONTACT, SERVICE_OPTIONS } from '../../data/site'
import Icon from '../Icon'
import { useCurrency } from '../../hooks/useCurrency'
import { sendLead } from '../../utils/leadForm'

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  service: SERVICE_OPTIONS[0],
  budget: 'starter',
  msg: '',
}

export default function Contact() {
  const { currency, formatFromUsd } = useCurrency()
  const [form, setForm] = useState(EMPTY)
  const [note, setNote] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [errors, setErrors] = useState({})

  const budgetOptions = useMemo(
    () => [
      { value: 'starter', label: `${formatFromUsd(799)} – Starter Website` },
      { value: 'growth', label: `${formatFromUsd(1499)} – Growth Website + Local SEO` },
      { value: 'custom', label: `${formatFromUsd(2500)}+ – Custom Web / App / Retainer` },
      { value: 'unsure', label: 'Not sure yet — start with Free Audit' },
    ],
    [formatFromUsd],
  )

  const onChange = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setErrors((prev) => ({ ...prev, [e.target.name]: undefined })) }

  const onSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!/\S+@\S+\.\S+/.test(form.email)) nextErrors.email = 'Please enter a valid email address.'
    if (!form.phone.trim()) nextErrors.phone = 'Please enter your phone / WhatsApp number.'
    if (!form.msg.trim()) nextErrors.msg = 'Please tell us about your project.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setNote({ ok: false, text: 'Please fix the highlighted fields.' })
      return
    }
    const budgetLabel = budgetOptions.find((b) => b.value === form.budget)?.label || form.budget
    setSending(true)
    setNote(null)
    try {
      await sendLead(`New website inquiry — ${form.name.trim()}`, {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        service: form.service,
        budget: budgetLabel,
        message: form.msg.trim(),
        form_type: 'Contact / call form (homepage)',
      })
      setNote({ ok: true, text: 'Thanks! We received your request and will reply within 1 business day.' })
      setSubmitted(true)
      setForm(EMPTY)
    } catch {
      setNote({
        ok: false,
        text: 'Something went wrong sending your message. Please try again, or WhatsApp us at +91 70420 88606.',
      })
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="section" id="contact">
      <div className="container grid2 contact-grid">
        <Reveal>
          <span className="eyebrow">Contact</span>
          <h2>Let's talk about your project</h2>
          <p>Fill in the form and our team will get back to you shortly.</p>
          <ul className="contact">
            <li><Icon name="mail" size={16} /> <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><Icon name="call" size={16} /> <a href={CONTACT.phoneHref}>{CONTACT.phone}</a></li>
            <li><Icon name="pin" size={16} /> {CONTACT.address}</li>
          </ul>
        </Reveal>
        <Reveal as="form" className="form" onSubmit={onSubmit} noValidate>
          {submitted ? (
            <div style={{ padding: '16px 0' }}>
              <h3 style={{ marginBottom: 8 }}>Thank you — your inquiry is in!</h3>
              <p style={{ color: 'var(--mute)', marginBottom: 16 }}>
                Our team will review your project details and follow up within 1 business day (with US EST/CST overlap).
              </p>
              <button className="btn btn--ghost" type="button" onClick={() => { setSubmitted(false); setNote(null) }}>
                Send another message
              </button>
            </div>
          ) : (
            <>
              <div className="row">
                <div className="form-field">
                  <label htmlFor="contact-name">Name *
                    <input id="contact-name" name="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'contact-name-error' : undefined} value={form.name} onChange={onChange} placeholder="Your full name" required />
                  </label>
                  {errors.name && <span className="field-error" id="contact-name-error" role="alert">{errors.name}</span>}
                </div>
                <div className="form-field">
                  <label htmlFor="contact-email">Email *
                    <input id="contact-email" type="email" name="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'contact-email-error' : undefined} value={form.email} onChange={onChange} placeholder="you@company.com" required />
                  </label>
                  {errors.email && <span className="field-error" id="contact-email-error" role="alert">{errors.email}</span>}
                </div>
              </div>
              <div className="row">
                <div className="form-field">
                  <label htmlFor="contact-phone">Phone / WhatsApp *
                    <input id="contact-phone" type="tel" name="phone" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'contact-phone-error' : undefined} value={form.phone} onChange={onChange} placeholder="+1 (555) 123-4567" required />
                  </label>
                  {errors.phone && <span className="field-error" id="contact-phone-error" role="alert">{errors.phone}</span>}
                </div>
                <label htmlFor="contact-budget">Estimated Budget ({currency})
                  <select id="contact-budget" name="budget" value={form.budget} onChange={onChange}>
                    {budgetOptions.map((b) => (
                      <option key={b.value} value={b.value}>{b.label}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label htmlFor="contact-service">Service
                <select id="contact-service" name="service" value={form.service} onChange={onChange}>
                  {SERVICE_OPTIONS.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
              <div className="form-field">
                <label htmlFor="contact-msg">Project details *
                  <textarea id="contact-msg" name="msg" aria-invalid={Boolean(errors.msg)} aria-describedby={errors.msg ? 'contact-msg-error' : undefined} rows="4" value={form.msg} onChange={onChange} placeholder="Tell us about your business, website URL, and goals..." required />
                </label>
                {errors.msg && <span className="field-error" id="contact-msg-error" role="alert">{errors.msg}</span>}
              </div>
              <button className="btn" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send Message'}</button>
              <p className="note" style={{ color: note?.ok ? '#4ade80' : '#f87171' }} role="status">{note?.text}</p>
            </>
          )}
        </Reveal>
      </div>
    </section>
  )
}
