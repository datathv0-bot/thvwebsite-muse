import { useState } from 'react'
import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'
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
  usePageTitle('Free Website & Local SEO Audit – THV Technologies')
  const [form, setForm] = useState(EMPTY)
  const [note, setNote] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.business.trim() || !/\S+@\S+\.\S+/.test(form.email)) {
      setNote({ ok: false, text: 'Please enter your name, business name, and a valid email.' })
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
              <li>Clear USD fix estimate (if you want us to handle it)</li>
            </ul>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a
                className="btn"
                href="#audit-form"
              >
                Book Free Audit ↗
              </a>
              <Link className="btn btn--ghost" to="/pricing">See USD Pricing</Link>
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
                  <label>Your Name
                    <input name="name" value={form.name} onChange={onChange} placeholder="Full name" required />
                  </label>
                  <label>Business Name
                    <input name="business" value={form.business} onChange={onChange} placeholder="Acme Dental / HVAC" required />
                  </label>
                </div>
                <div className="row">
                  <label>Email
                    <input type="email" name="email" value={form.email} onChange={onChange} placeholder="you@business.com" required />
                  </label>
                  <label>Phone (optional)
                    <input type="tel" name="phone" value={form.phone} onChange={onChange} placeholder="+1 (555) 123-4567" />
                  </label>
                </div>
                <label>Website URL
                  <input name="website" value={form.website} onChange={onChange} placeholder="https://yourbusiness.com" />
                </label>
                <label>Industry
                  <select name="industry" value={form.industry} onChange={onChange}>
                    {INDUSTRIES.map((i) => (
                      <option key={i}>{i}</option>
                    ))}
                  </select>
                </label>
                <label>Main goal or challenge
                  <textarea name="notes" rows="3" value={form.notes} onChange={onChange} placeholder="More booked calls, faster site, Google Maps ranking..." />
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
