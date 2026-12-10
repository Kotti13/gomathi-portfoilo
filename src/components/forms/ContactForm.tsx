'use client'

import React, { useState } from 'react'
import { Send, Loader2, CheckCircle } from 'lucide-react'
import { useUI } from '@/components/providers/UILabelsProvider'

type FormState = 'idle' | 'loading' | 'success' | 'error'

export function ContactForm() {
  const ui = useUI()
  const [state, setState] = useState<FormState>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('loading')
    setErrorMsg('')

    const form = e.currentTarget
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      subject: (form.elements.namedItem('subject') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
      honeypot: (form.elements.namedItem('honeypot') as HTMLInputElement)?.value || '',
      source: window.location.pathname,
    }

    // Spam check — if honeypot has value, silently succeed
    if (data.honeypot) {
      setState('success')
      return
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (res.ok) {
        setState('success')
        form.reset()
      } else {
        const json = await res.json().catch(() => ({}))
        throw new Error(json.error || 'Something went wrong. Please try again.')
      }
    } catch (err: any) {
      setState('error')
      setErrorMsg(err.message || 'Unable to send message. Please try again or email directly.')
    }
  }

  if (state === 'success') {
    return (
      <div
        className="flex flex-col items-center justify-center py-16 text-center rounded-2xl"
        style={{ backgroundColor: 'hsl(var(--primary-muted))', border: '1px solid hsl(var(--primary) / 0.2)' }}
      >
        <CheckCircle size={40} className="mb-4" style={{ color: 'hsl(var(--primary))' }} />
        <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
          {ui.contact.successTitle}
        </h3>
        <p className="text-sm" style={{ color: 'hsl(var(--foreground-muted))' }}>
          {ui.contact.successText}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
      {/* Honeypot — visually hidden spam trap */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="honeypot">Leave this empty</label>
        <input type="text" id="honeypot" name="honeypot" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium mb-1.5">
              {ui.contact.formName} <span aria-hidden="true" className="text-red-500">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder={ui.contact.placeholderName}
              className="w-full px-4 py-3 rounded-xl text-sm transition-colors"
              style={{
                border: '1px solid hsl(var(--border))',
                backgroundColor: 'hsl(var(--card))',
                outline: 'none',
              }}
              onFocus={(e) => (e.target.style.borderColor = 'hsl(var(--primary))')}
              onBlur={(e) => (e.target.style.borderColor = 'hsl(var(--border))')}
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium mb-1.5">
              {ui.contact.formEmail} <span aria-hidden="true" className="text-red-500">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={ui.contact.placeholderEmail}
              className="w-full px-4 py-3 rounded-xl text-sm transition-colors"
              style={{
                border: '1px solid hsl(var(--border))',
                backgroundColor: 'hsl(var(--card))',
                outline: 'none',
              }}
              onFocus={(e) => (e.target.style.borderColor = 'hsl(var(--primary))')}
              onBlur={(e) => (e.target.style.borderColor = 'hsl(var(--border))')}
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-sm font-medium mb-1.5">
            {ui.contact.formSubject}
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            placeholder={ui.contact.placeholderSubject}
            className="w-full px-4 py-3 rounded-xl text-sm transition-colors"
            style={{
              border: '1px solid hsl(var(--border))',
              backgroundColor: 'hsl(var(--card))',
              outline: 'none',
            }}
            onFocus={(e) => (e.target.style.borderColor = 'hsl(var(--primary))')}
            onBlur={(e) => (e.target.style.borderColor = 'hsl(var(--border))')}
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm font-medium mb-1.5">
            {ui.contact.formMessage} <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            placeholder={ui.contact.placeholderMessage}
            className="w-full px-4 py-3 rounded-xl text-sm transition-colors resize-none"
            style={{
              border: '1px solid hsl(var(--border))',
              backgroundColor: 'hsl(var(--card))',
              outline: 'none',
            }}
            onFocus={(e) => (e.target.style.borderColor = 'hsl(var(--primary))')}
            onBlur={(e) => (e.target.style.borderColor = 'hsl(var(--border))')}
          />
        </div>

        {state === 'error' && (
          <div
            role="alert"
            className="p-3 rounded-lg text-sm"
            style={{ backgroundColor: 'hsl(0 65% 96%)', color: 'hsl(0 65% 40%)', border: '1px solid hsl(0 65% 88%)' }}
          >
            {errorMsg}
          </div>
        )}

        <button
          type="submit"
          disabled={state === 'loading'}
          className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white transition-opacity disabled:opacity-60"
          style={{ backgroundColor: 'hsl(var(--primary))' }}
        >
          {state === 'loading' ? (
            <><Loader2 size={16} className="animate-spin" /> {ui.contact.sending}</>
          ) : (
            <><Send size={15} /> {ui.contact.send}</>
          )}
        </button>

        <p className="text-xs" style={{ color: 'hsl(var(--foreground-subtle))' }}>
          {ui.contact.privacyNote}
        </p>
      </div>
    </form>
  )
}
