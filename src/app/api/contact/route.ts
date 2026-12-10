import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { notifyContactSubmission } from '@/lib/notify'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    // Validate required fields
    const { name, email, message, subject, source, honeypot } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required.' }, { status: 400 })
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
    }

    // Spam check
    if (honeypot) {
      // Silently succeed — bot submission
      return NextResponse.json({ ok: true })
    }

    // Sanitize inputs
    const sanitize = (str: string) =>
      String(str).slice(0, 2000).replace(/[<>]/g, '')

    const payload = await getPayload({ config: configPromise })

    const data = {
      name: sanitize(name).slice(0, 100),
      email: sanitize(email).slice(0, 200),
      subject: sanitize(subject || '').slice(0, 200),
      message: sanitize(message),
      source: sanitize(source || '').slice(0, 100),
    }

    await payload.create({
      collection: 'contact-submissions',
      data: { ...data, honeypot: '' },
    })

    // Email Gomathi (best effort: the submission is already saved above).
    const settings: any = await payload.findGlobal({ slug: 'site-settings' }).catch((): null => null)
    await notifyContactSubmission(data, settings?.email)

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Contact form error:', err)
    return NextResponse.json(
      { error: 'Failed to send message. Please try emailing directly.' },
      { status: 500 },
    )
  }
}
