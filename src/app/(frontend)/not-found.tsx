'use client'
import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ backgroundColor: 'hsl(var(--background))' }}
    >
      <div className="text-center max-w-md">
        <div
          className="text-9xl font-black mb-2 tracking-tighter"
          style={{
            fontWeight: 900,
            color: 'hsl(var(--border))',
            letterSpacing: '-0.05em',
          }}
        >
          404
        </div>

        <h1
          className="text-2xl font-bold mb-3 tracking-tight"
          style={{ color: 'hsl(var(--foreground))' }}
        >
          Page not found
        </h1>

        <p
          className="text-sm leading-relaxed mb-10"
          style={{ color: 'hsl(var(--foreground-muted))' }}
        >
          The page you're looking for doesn't exist, or may have moved.
          Let's get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/" className="btn-primary">
            <Home size={14} strokeWidth={1.5} />
            Go Home
          </Link>
          <button
            onClick={() => history.back()}
            className="btn-secondary"
          >
            <ArrowLeft size={14} strokeWidth={1.5} />
            Go Back
          </button>
        </div>
      </div>
    </div>
  )
}
