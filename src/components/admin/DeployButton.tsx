'use client'

import React, { useState } from 'react'

export function DeployButton() {
  const [state, setState] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle')
  const [msg, setMsg] = useState('')

  async function deploy() {
    if (!window.confirm('Rebuild and redeploy the live website now?')) return
    setState('loading')
    setMsg('')
    try {
      const res = await fetch('/api/deploy', { method: 'POST', credentials: 'include' })
      const json = await res.json()
      setState(json.ok ? 'ok' : 'error')
      setMsg(json.message || json.error || '')
    } catch {
      setState('error')
      setMsg('Could not reach the server.')
    }
  }

  return (
    <div
      style={{
        margin: '0 0 24px', padding: 20, border: '1px solid var(--theme-elevation-150)',
        borderRadius: 8, background: 'var(--theme-elevation-50)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap',
      }}
    >
      <div>
        <strong style={{ display: 'block', marginBottom: 4 }}>🚀 Publish website</strong>
        <span style={{ fontSize: 14, opacity: 0.75 }}>
          Content edits appear automatically. Use this to rebuild and redeploy the whole site on Vercel.
        </span>
        {msg && (
          <div style={{ marginTop: 8, fontSize: 14, color: state === 'error' ? 'var(--theme-error-500)' : 'var(--theme-success-500)' }}>
            {msg}
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={deploy}
        disabled={state === 'loading'}
        className="btn btn--style-primary btn--size-medium"
        style={{ cursor: state === 'loading' ? 'wait' : 'pointer' }}
      >
        {state === 'loading' ? 'Deploying…' : 'Deploy now'}
      </button>
    </div>
  )
}
