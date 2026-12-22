import { NextResponse, type NextRequest } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

// Crawlers that run JavaScript (Googlebot does) would otherwise be counted.
const BOT_UA_RE =
  /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|whatsapp|telegram|preview|headless|lighthouse|pagespeed|vercel|uptime|monitor/i

function noContent() {
  return new NextResponse(null, { status: 204 })
}

/**
 * Public-site visit beacon (see components/photographer/SiteViewBeacon.tsx and
 * supabase/migrations/20261222000000_add_site_daily_views.sql). Always answers
 * 204 — a counting failure must never surface on a photographer's site.
 */
export async function POST(request: NextRequest) {
  try {
    const userAgent = request.headers.get('user-agent') ?? ''
    if (!userAgent || BOT_UA_RE.test(userAgent)) return noContent()

    const body = (await request.json().catch(() => null)) as
      | { studioId?: unknown; newVisitor?: unknown }
      | null
    const studioId = typeof body?.studioId === 'string' ? body.studioId : ''
    if (!UUID_RE.test(studioId)) return noContent()

    // The photographer looking at her own site is not a visit. Only a request
    // carrying a session cookie (main domain) costs an auth lookup; anonymous
    // visitors have none, so this adds no Supabase request for them.
    if (request.cookies.getAll().some((cookie) => cookie.name.startsWith('sb-'))) {
      const supabase = await createClient()
      const { data } = await supabase.auth.getUser()
      if (data.user?.id === studioId) return noContent()
    }

    const admin = createAdminClient()
    const { error } = await admin.rpc('record_site_view', {
      p_user_id: studioId,
      p_new_visitor: body?.newVisitor === true,
    })
    if (error) {
      console.error('[site-view] record failed', { message: error.message })
    }
  } catch (error) {
    console.error('[site-view] failed', {
      message: error instanceof Error ? error.message : String(error),
    })
  }
  return noContent()
}
