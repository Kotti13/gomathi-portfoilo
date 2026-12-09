'use client'
import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f6f6f6', padding: '2rem' }}>
      <div style={{ textAlign: 'center' }}>
        <p style={{ fontSize: 'clamp(100px, 20vw, 200px)', fontWeight: 400, color: '#dbdbdb', lineHeight: 1, margin: 0 }}>404</p>
        <h1 style={{ fontSize: 32, fontWeight: 400, color: '#1d1d1d', marginBottom: '1rem' }}>Page not found</h1>
        <p style={{ fontSize: 18, color: '#6c6c6c', marginBottom: '2.5rem' }}>The page you're looking for doesn't exist or has moved.</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', height: 48, padding: '0 1.5rem', borderRadius: '9999px', background: '#1d1d1d', color: 'white', fontSize: 16 }}>
            Go Home
          </Link>
          <button onClick={() => history.back()} style={{ display: 'inline-flex', alignItems: 'center', height: 48, padding: '0 1.5rem', borderRadius: '9999px', border: '1px solid #9c9c9c', color: '#1d1d1d', fontSize: 16, background: 'none', cursor: 'pointer' }}>
            Go Back
          </button>
        </div>
      </div>
    </div>
  )
}
