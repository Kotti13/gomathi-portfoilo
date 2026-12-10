/**
 * Email notification for new contact-form submissions, sent through Resend's REST API.
 * Never throws: a failed email must not fail the visitor's submission (it is already saved).
 *
 * Env:
 *   RESEND_API_KEY        required to send
 *   CONTACT_NOTIFY_EMAIL  recipient (falls back to Site Settings email)
 *   CONTACT_FROM_EMAIL    sender, e.g. "Portfolio <noreply@yourdomain.com>"
 *                         (default "Portfolio <onboarding@resend.dev>" only delivers to the Resend account owner)
 */
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export async function notifyContactSubmission(
  sub: { name: string; email: string; subject?: string; message: string; source?: string },
  fallbackTo?: string | null,
): Promise<{ sent: boolean; reason?: string }> {
  const key = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_NOTIFY_EMAIL || fallbackTo
  if (!key) return { sent: false, reason: 'RESEND_API_KEY not set' }
  if (!to) return { sent: false, reason: 'no recipient configured' }

  const subject = `New portfolio message${sub.subject ? `: ${sub.subject}` : ` from ${sub.name}`}`
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:560px">
      <h2 style="margin:0 0 12px">New contact form message</h2>
      <p><strong>Name:</strong> ${esc(sub.name)}<br>
         <strong>Email:</strong> <a href="mailto:${esc(sub.email)}">${esc(sub.email)}</a><br>
         ${sub.subject ? `<strong>Subject:</strong> ${esc(sub.subject)}<br>` : ''}
         ${sub.source ? `<strong>Page:</strong> ${esc(sub.source)}<br>` : ''}</p>
      <p style="white-space:pre-wrap;border-left:3px solid #ddd;padding-left:12px">${esc(sub.message)}</p>
      <p style="color:#888;font-size:12px">Reply to this email to answer ${esc(sub.name)} directly. Also stored in /admin → Contact Submissions.</p>
    </div>`

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
        to: [to],
        reply_to: sub.email,
        subject,
        html,
      }),
    })
    if (!res.ok) {
      const detail = (await res.text()).slice(0, 200)
      console.error('Contact notify failed:', res.status, detail)
      return { sent: false, reason: `Resend ${res.status}` }
    }
    return { sent: true }
  } catch (e) {
    console.error('Contact notify error:', e)
    return { sent: false, reason: 'network error' }
  }
}
