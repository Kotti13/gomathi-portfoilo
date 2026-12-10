import { getPayload } from 'payload'
import configPromise from '@payload-config'

/**
 * Triggers a fresh Vercel build/deploy (rebuilds from the connected GitHub repo).
 * Only logged-in Payload admins may call this.
 */
export async function POST(req: Request) {
  const payload = await getPayload({ config: configPromise })
  const { user } = await payload.auth({ headers: req.headers })
  if (!user) return Response.json({ ok: false, error: 'Not authorised' }, { status: 401 })

  const hook = process.env.DEPLOY_HOOK_URL
  if (!hook) return Response.json({ ok: false, error: 'DEPLOY_HOOK_URL is not configured' }, { status: 500 })

  const res = await fetch(hook, { method: 'POST' })
  if (!res.ok) return Response.json({ ok: false, error: `Vercel responded ${res.status}` }, { status: 502 })

  return Response.json({ ok: true, message: 'Deploy started. The new build is live in about 1–2 minutes.' })
}
