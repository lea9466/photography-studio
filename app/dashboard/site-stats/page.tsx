import { redirect } from 'next/navigation'
import { BarChart3 } from 'lucide-react'
import { requireDashboardContext } from '@/lib/auth/dashboard-context'
import { ProFeatureLockedPage } from '@/components/dashboard/ProFeatureLockedPage'
import { getStudioEntitlements } from '@/lib/subscriptions/loader'
import { createAdminClient } from '@/lib/supabase/admin'

export const dynamic = 'force-dynamic'

const DAYS_SHOWN = 30

type DayStat = { day: string; views: number; visitors: number }

/** Israel-time YYYY-MM-DD, `offset` days back from today. */
function israelDate(offset: number): string {
  const date = new Date(Date.now() - offset * 24 * 60 * 60 * 1000)
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem' }).format(date)
}

function formatDayLabel(day: string): string {
  const [, month, date] = day.split('-')
  return `${Number(date)}/${Number(month)}`
}

function sum(days: DayStat[], key: 'views' | 'visitors'): number {
  return days.reduce((total, day) => total + day[key], 0)
}

function PageHeader() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-(--border) bg-(--dashboard-surface) px-7 py-6 md:px-9 md:py-7">
      <div className="flex items-start gap-5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#7D3A52]/10 text-[#7D3A52] ring-1 ring-[#7D3A52]/10">
          <BarChart3 className="h-5 w-5" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-(--foreground) md:text-[1.65rem]">
            כניסות לאתר
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-(--muted)">
            כמה פעמים נכנסו לאתר הציבורי שלך וכמה אנשים שונים ביקרו בו, בכל יום.
          </p>
        </div>
      </div>
    </div>
  )
}

function StatTile({ label, views, visitors }: { label: string; views: number; visitors: number }) {
  return (
    <div className="rounded-2xl border border-(--border) bg-white/80 p-5">
      <p className="text-sm text-(--muted)">{label}</p>
      <p className="mt-2 text-3xl font-bold text-(--foreground)">{visitors.toLocaleString('he-IL')}</p>
      <p className="text-xs text-(--muted)">מבקרות</p>
      <p className="mt-3 text-sm text-(--foreground)">
        {views.toLocaleString('he-IL')} <span className="text-(--muted)">צפיות בעמודים</span>
      </p>
    </div>
  )
}

export default async function SiteStatsPage() {
  let context
  try {
    context = await requireDashboardContext()
  } catch {
    redirect('/login')
  }

  const { userId } = context
  const entitlements = await getStudioEntitlements(userId)

  if (!entitlements.features.site_stats) {
    return (
      <div className="animate-fade-in">
        <div className="mx-auto max-w-5xl space-y-10 px-6 py-8 md:px-10 md:py-12">
          <PageHeader />
          <ProFeatureLockedPage
            title="כניסות לאתר זמינות בגרסת PRO"
            description="שדרגי כדי לראות כמה אנשים נכנסו לאתר שלך בכל יום."
          />
        </div>
      </div>
    )
  }

  const firstDay = israelDate(DAYS_SHOWN - 1)
  const { data, error } = await createAdminClient()
    .from('site_daily_views')
    .select('day, views, visitors')
    .eq('user_id', userId)
    .gte('day', firstDay)

  if (error) {
    console.error('[SiteStatsPage] failed to load site_daily_views:', error.message)
  }

  const byDay = new Map((data ?? []).map((row) => [row.day, row]))
  // Oldest first, every day present (zero when nobody visited).
  const days: DayStat[] = Array.from({ length: DAYS_SHOWN }, (_, index) => {
    const day = israelDate(DAYS_SHOWN - 1 - index)
    const row = byDay.get(day)
    return { day, views: row?.views ?? 0, visitors: row?.visitors ?? 0 }
  })

  const today = days.slice(-1)
  const lastWeek = days.slice(-7)
  const maxVisitors = Math.max(1, ...days.map((day) => day.visitors))
  const hasAnyData = days.some((day) => day.views > 0)

  return (
    <div className="animate-fade-in">
      <div className="mx-auto max-w-5xl space-y-8 px-6 py-8 md:px-10 md:py-12">
        <PageHeader />

        <div className="grid gap-4 sm:grid-cols-3">
          <StatTile label="היום" views={sum(today, 'views')} visitors={sum(today, 'visitors')} />
          <StatTile label="7 ימים אחרונים" views={sum(lastWeek, 'views')} visitors={sum(lastWeek, 'visitors')} />
          <StatTile label="30 ימים אחרונים" views={sum(days, 'views')} visitors={sum(days, 'visitors')} />
        </div>

        <div className="rounded-2xl border border-(--border) bg-white/80 p-5 md:p-6">
          <h2 className="text-base font-semibold text-(--foreground)">מבקרות בכל יום</h2>
          {hasAnyData ? (
            <div dir="ltr" className="mt-6">
              <div className="flex h-40 items-end gap-1" role="img" aria-label="מבקרות ב-30 הימים האחרונים">
                {days.map((day) => (
                  <div
                    key={day.day}
                    className="flex h-full flex-1 items-end"
                    title={`${formatDayLabel(day.day)}: ${day.visitors} מבקרות, ${day.views} צפיות`}
                  >
                    <div
                      className="w-full rounded-t-sm bg-[#7D3A52]"
                      style={{ height: `${Math.max(day.visitors > 0 ? 4 : 0, (day.visitors / maxVisitors) * 100)}%` }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-2 flex justify-between text-xs text-(--muted)">
                <span>{formatDayLabel(days[0].day)}</span>
                <span>{formatDayLabel(days[days.length - 1].day)}</span>
              </div>
            </div>
          ) : (
            <p className="mt-4 text-sm text-(--muted)">
              עדיין אין כניסות לספור. הספירה פועלת מ-22/12/2026 — ברגע שמישהו ייכנס לאתר שלך זה יופיע כאן.
            </p>
          )}
        </div>

        <div className="space-y-1 text-xs leading-relaxed text-(--muted)">
          <p>מבקרת = דפדפן אחד ביום. מי שנכנסת כמה פעמים באותו יום נספרת פעם אחת. מטלפון ומחשב היא תיספר פעמיים.</p>
          <p>צפיות = כל עמוד שנפתח באתר (רענון של אותו עמוד לא נספר שוב).</p>
          <p>הכניסות שלך לאתר שלך, כשאת מחוברת לדשבורד, לא נספרות. רובוטים של גוגל וכדומה גם לא נספרים.</p>
        </div>
      </div>
    </div>
  )
}
