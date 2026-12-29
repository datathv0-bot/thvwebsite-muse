import { useState } from 'react'
import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'
import { useCurrency } from '../hooks/useCurrency'
import { sendLead } from '../utils/leadForm'

const EMPTY = {
  name: '',
  business: '',
  website: '',
  email: '',
  phone: '',
  industry: 'Home Services (HVAC, Plumbing, Roofing, etc.)',
  notes: '',
}

const INDUSTRIES = [
  'Home Services (HVAC, Plumbing, Roofing, etc.)',
  'Dental / Medical Practice',
  'Other Local US Business',
]

export default function Audit() {
  const { currency } = useCurrency()
  usePageTitle('Free Website & Local SEO Audit | THV Technologies')
  const [form, setForm] = useState(EMPTY)
  const [note, setNote] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [errors, setErrors] = useState({})

  const onChange = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setErrors((prev) => ({ ...prev, [e.target.name]: undefined })) }

  const onSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!form.business.trim()) nextErrors.business = 'Please enter your business name.'
    if (!/\S+@\S+\.\S+/.test(form.email)) nextErrors.email = 'Please enter a valid email address.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setNote({ ok: false, text: 'Please fix the highlighted fields.' })
      return
    }
    setSending(true)
    setNote(null)
    try {
      await sendLead(`New free audit request — ${form.business.trim()}`, {
        name: form.name.trim(),
        business: form.business.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        website: form.website.trim(),
        industry: form.industry,
        notes: form.notes.trim(),
        form_type: 'Free audit form (/audit)',
      })
      setNote({ ok: true, text: 'Audit request received! We will send your video/written audit within 48 hours.' })
      setSubmitted(true)
      setForm(EMPTY)
    } catch {
      setNote({
        ok: false,
        text: 'Something went wrong sending your request. Please try again, or WhatsApp us at +91 70420 88606.',
      })
    } finally {
      setSending(false)
    }
  }

  return (
    <main style={{ paddingTop: 110 }}>
      <section className="section">
        <div className="container grid2">
          <div>
            <span className="eyebrow">Free 15-Minute Audit</span>
            <h1>Find out why local leads aren&rsquo;t booking</h1>
            <p style={{ color: 'var(--mute)', margin: '14px 0 22px' }}>
              We&rsquo;ll review your current website, mobile speed, Google Business Profile, and call-to-action flow,
              then send you a clear action plan—no obligation.
            </p>
            <ul className="ticks" style={{ marginBottom: 26 }}>
              <li>Mobile speed &amp; Core Web Vitals check</li>
              <li>Google Maps &amp; local SEO keyword gaps</li>
              <li>Above-the-fold conversion &amp; click-to-call review</li>
              <li>Clear {currency} fix estimate (if you want us to handle it)</li>
            </ul>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a
                className="btn"
                href="#audit-form"
              >
                Book Free Audit ↓
              </a>
              <Link className="btn btn--ghost" to="/pricing">See {currency} Pricing</Link>
            </div>
            <p style={{ color: 'var(--mute)', fontSize: '.85rem', marginTop: 10 }}>
              Prefer async? Fill out the form and we&rsquo;ll email your audit within 48 hours.
            </p>
          </div>

          <form id="audit-form" className="form" onSubmit={onSubmit} noValidate>
            {submitted ? (
              <div style={{ padding: '16px 0' }}>
                <h3 style={{ marginBottom: 8 }}>Audit request received!</h3>
                <p style={{ color: 'var(--mute)', marginBottom: 16 }}>
                  We&rsquo;re reviewing your site and local listings. You&rsquo;ll receive your audit within 48 hours,
                  or you can pick a live call time directly.
                </p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <a className="btn" href="mailto:admin@thvtechnologies.com?subject=Live%20call%20request">
                    Email Us for a Live Call ↗
                  </a>
                  <button className="btn btn--ghost" type="button" onClick={() => { setSubmitted(false); setNote(null) }}>
                    Submit another site
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="row">
                  <div className="form-field">
                    <label htmlFor="audit-name">Your Name *
                      <input id="audit-name" name="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'audit-name-error' : undefined} value={form.name} onChange={onChange} placeholder="Full name" required />
                    </label>
                    {errors.name && <span className="field-error" id="audit-name-error" role="alert">{errors.name}</span>}
                  </div>
                  <div className="form-field">
                    <label htmlFor="audit-business">Business Name *
                      <input id="audit-business" name="business" aria-invalid={Boolean(errors.business)} aria-describedby={errors.business ? 'audit-business-error' : undefined} value={form.business} onChange={onChange} placeholder="Acme Dental / HVAC" required />
                    </label>
                    {errors.business && <span className="field-error" id="audit-business-error" role="alert">{errors.business}</span>}
                  </div>
                </div>
                <div className="row">
                  <div className="form-field">
                    <label htmlFor="audit-email">Email *
                      <input id="audit-email" type="email" name="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'audit-email-error' : undefined} value={form.email} onChange={onChange} placeholder="you@business.com" required />
                    </label>
                    {errors.email && <span className="field-error" id="audit-email-error" role="alert">{errors.email}</span>}
                  </div>
                  <label htmlFor="audit-phone">Phone (optional)
                    <input id="audit-phone" type="tel" name="phone" value={form.phone} onChange={onChange} placeholder="+1 (555) 123-4567" />
                  </label>
                </div>
                <label htmlFor="audit-website">Website URL
                  <input id="audit-website" name="website" value={form.website} onChange={onChange} placeholder="https://yourbusiness.com" />
                </label>
                <label htmlFor="audit-industry">Industry
                  <select id="audit-industry" name="industry" value={form.industry} onChange={onChange}>
                    {INDUSTRIES.map((i) => (
                      <option key={i}>{i}</option>
                    ))}
                  </select>
                </label>
                <label htmlFor="audit-notes">Main goal or challenge
                  <textarea id="audit-notes" name="notes" rows="3" value={form.notes} onChange={onChange} placeholder="More booked calls, faster site, Google Maps ranking..." />
                </label>
                <button className="btn" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Request Free Audit'}</button>
                <p className="note" style={{ color: note?.ok ? '#4ade80' : '#f87171' }} role="status">{note?.text}</p>
              </>
            )}
          </form>
        </div>
      </section>
    </main>
  )
}
