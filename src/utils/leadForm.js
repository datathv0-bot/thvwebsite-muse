import { CONTACT } from '../data/site'

// Sends a lead form to CONTACT.leadEmail via FormSubmit's AJAX endpoint.
// The first submission to a new address triggers a one-time activation
// email to that address; leads are held by FormSubmit until it is clicked.
export async function sendLead(subject, fields) {
  const target = (CONTACT.leadEmail || '').trim()
  if (!target || target === 'PASTE-YOUR-SECOND-EMAIL-HERE') {
    throw new Error('Lead email is not configured yet (src/data/site.js -> CONTACT.leadEmail).')
  }

  const response = await fetch(`https://formsubmit.co/ajax/${target}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      ...fields,
      _subject: subject,
      _replyto: fields.email,
      _template: 'table',
      _captcha: 'false',
    }),
  })

  if (!response.ok) {
    throw new Error(`Lead form failed with status ${response.status}.`)
  }

  const data = await response.json().catch(() => null)
  if (data && data.success === false) {
    throw new Error(data.message || 'Lead form was rejected.')
  }
  return data
}
