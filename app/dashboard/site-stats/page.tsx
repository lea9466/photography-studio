import { redirect } from 'next/navigation'
import { BarChart3, CalendarDays, Eye, Info, TrendingDown, TrendingUp, Users } from 'lucide-react'
import { requireDashboardContext } from '@/lib/auth/dashboard-context'
import { ProFeatureLockedPage } from '@/components/dashboard/ProFeatureLockedPage'
import { getStudioEntitlements } from '@/lib/subscriptions/loader'
import { createAdminClient } from '@/lib/supabase/admin'

export const dynamic = 'force-dynamic'

const DAYS_SHOWN = 30
/** First day visits were counted on any site (the day the beacon shipped). */
const COUNTING_START = '2026-12-22'
const COUNTING_START_LABEL = '22/12/2026'
const ACCENT = '#7D3A52'

/** `counted: false` = a day before COUNTING_START — unknown, not zero. */
type DayStat = { day: string; views: number; visitors: number; counted: boolean }

/** Israel-time YYYY-MM-DD, `offset` days back from today. */
function israelDate(offset: number): string {
  const date = new Date(Date.now() - offset * 24 * 60 * 60 * 1000)
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem' }).format(date)
}

function formatDayLabel(day: string): string {
  const [, month, date] = day.split('-')
  return `${Number(date)}/${Number(month)}`
}

function formatNumber(value: number): string {
  return value.toLocaleString('he-IL')
}

function sum(days: DayStat[], key: 'views' | 'visitors'): number {
  return days.reduce((total, day) => total + day[key], 0)
}

/** Round the axis top up to a clean number so the gridlines land on round ticks. */
function niceAxisMax(value: number): number {
  if (value <= 4) return 4
  const magnitude = 10 ** Math.floor(Math.log10(value))
  for (const step of [1, 2, 2.5, 5, 10]) {
    const candidate = step * magnitude
    if (candidate >= value) return Math.ceil(candidate / 2) * 2
  }
  return value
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
            כמה אנשים ביקרו באתר הציבורי שלך וכמה עמודים הם פתחו, בכל יום.
          </p>
        </div>
      </div>
    </div>
  )
}

function CountingStartNotice() {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-[#7D3A52]/15 bg-[#7D3A52]/5 px-5 py-4 text-sm leading-relaxed text-(--foreground)">
      <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-[#7D3A52]" />
      <p>
        <span className="font-semibold">הספירה התחילה ב-{COUNTING_START_LABEL}.</span>{' '}
        כניסות מלפני התאריך הזה לא נספרו, ולכן הן לא מופיעות כאן — המספרים יגדלו ככל שיעברו הימים.
      </p>
    </div>
  )
}

/** Change vs. the previous period of the same length; hidden while that period predates counting. */
function Trend({ current, previous }: { current: number; previous: number | null }) {
  if (previous === null) return null
  if (previous === 0) {
    return current > 0 ? <p className="text-xs text-(--muted)">אין נתונים להשוואה מהתקופה הקודמת</p> : null
  }
  const change = Math.round(((current - previous) / previous) * 100)
  if (change === 0) return <p className="text-xs text-(--muted)">כמו בתקופה הקודמת</p>
  const up = change > 0
  const Icon = up ? TrendingUp : TrendingDown
  return (
    <p className="flex items-center gap-1 text-xs text-(--muted)">
      <Icon className={`h-3.5 w-3.5 ${up ? 'text-emerald-700' : 'text-(--muted)'}`} aria-hidden />
      <span className="font-semibold text-(--foreground)">{up ? '+' : '−'}{Math.abs(change)}%</span>
      לעומת התקופה הקודמת
    </p>
  )
}

function StatTile({
  label,
  visitors,
  views,
  previousVisitors,
  featured = false,
}: {
  label: string
  visitors: number
  views: number
  previousVisitors: number | null
  featured?: boolean
}) {
  return (
    <div
      className={`flex flex-col gap-3 rounded-2xl border p-5 ${
        featured ? 'border-[#7D3A52]/25 bg-linear-to-br from-[#7D3A52]/[0.07] to-white' : 'border-(--border) bg-white/80'
      }`}
    >
      <p className="text-sm font-medium text-(--muted)">{label}</p>
      <div>
        <p className="text-4xl font-bold tracking-tight text-(--foreground)">{formatNumber(visitors)}</p>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-(--muted)">
          <Users className="h-3.5 w-3.5" aria-hidden />
          מבקרות
        </p>
      </div>
      <div className="mt-auto space-y-1.5 border-t border-(--border)/60 pt-3">
        <p className="flex items-center gap-1.5 text-sm text-(--foreground)">
          <Eye className="h-3.5 w-3.5 text-(--muted)" aria-hidden />
          <span className="font-semibold">{formatNumber(views)}</span>
          <span className="text-(--muted)">צפיות בעמודים</span>
        </p>
        <Trend current={visitors} previous={previousVisitors} />
      </div>
    </div>
  )
}

function VisitorsChart({ days }: { days: DayStat[] }) {
  const axisMax = niceAxisMax(Math.max(...days.map((day) => day.visitors)))
  const ticks = [axisMax, axisMax / 2, 0]
  const peak = days.reduce((best, day) => (day.visitors > best.visitors ? day : best), days[0])
  // Day labels under the axis: first, every 7th, and today.
  const labelIndexes = new Set([0, 7, 14, 21, days.length - 1])

  return (
    <div dir="ltr" className="mt-6">
      <div className="flex gap-3">
        {/* Y axis */}
        <div className="relative h-48 w-8 shrink-0 text-right text-[11px] text-(--muted)">
          {ticks.map((tick, index) => (
            <span
              key={tick}
              className="absolute right-0 -translate-y-1/2"
              style={{ top: `${(index / (ticks.length - 1)) * 100}%` }}
            >
              {formatNumber(tick)}
            </span>
          ))}
        </div>

        <div className="relative h-48 flex-1">
          {/* Gridlines: recessive hairlines, the baseline a touch stronger */}
          {ticks.map((tick, index) => (
            <div
              key={tick}
              className={`absolute inset-x-0 h-px ${index === ticks.length - 1 ? 'bg-(--border)' : 'bg-(--border)/50'}`}
              style={{ top: `${(index / (ticks.length - 1)) * 100}%` }}
            />
          ))}

          <div className="absolute inset-0 flex items-end gap-0.5" role="list" aria-label="מבקרות ב-30 הימים האחרונים">
            {days.map((day) => {
              const height = day.counted
                ? Math.max(day.visitors > 0 ? 3 : 0, (day.visitors / axisMax) * 100)
                : 0
              const isPeak = day.counted && day.visitors > 0 && day === peak
              return (
                <div
                  key={day.day}
                  role="listitem"
                  tabIndex={0}
                  className="group relative flex h-full flex-1 items-end justify-center outline-none"
                  aria-label={
                    day.counted
                      ? `${formatDayLabel(day.day)}: ${day.visitors} מבקרות, ${day.views} צפיות`
                      : `${formatDayLabel(day.day)}: לפני תחילת הספירה`
                  }
                >
                  {day.counted ? (
                    <div
                      className="w-full max-w-6 rounded-t-[4px] transition-opacity group-hover:opacity-80 group-focus-visible:opacity-80"
                      style={{ height: `${height}%`, backgroundColor: ACCENT }}
                    />
                  ) : (
                    <div className="h-full w-full max-w-6 rounded-t-[4px] bg-[repeating-linear-gradient(135deg,transparent_0_4px,rgba(125,58,82,0.07)_4px_6px)]" />
                  )}

                  {isPeak ? (
                    <span
                      className="pointer-events-none absolute text-[11px] font-semibold text-(--foreground)"
                      style={{ bottom: `calc(${height}% + 4px)` }}
                    >
                      {formatNumber(day.visitors)}
                    </span>
                  ) : null}

                  {/* Tooltip — value first, date second */}
                  <div className="pointer-events-none absolute bottom-full z-10 mb-2 hidden whitespace-nowrap rounded-lg border border-(--border) bg-white px-3 py-2 text-right shadow-lg group-hover:block group-focus-visible:block" dir="rtl">
                    <p className="text-[11px] text-(--muted)">{formatDayLabel(day.day)}</p>
                    {day.counted ? (
                      <>
                        <p className="text-sm font-semibold text-(--foreground)">{formatNumber(day.visitors)} מבקרות</p>
                        <p className="text-xs text-(--muted)">{formatNumber(day.views)} צפיות</p>
                      </>
                    ) : (
                      <p className="text-xs text-(--muted)">לפני תחילת הספירה</p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* X axis */}
      <div className="mt-2 flex gap-0.5 ps-11 text-[11px] text-(--muted)">
        {days.map((day, index) => (
          <span key={day.day} className="flex-1 text-center">
            {labelIndexes.has(index) ? (index === days.length - 1 ? 'היום' : formatDayLabel(day.day)) : ''}
          </span>
        ))}
      </div>
    </div>
  )
}

function StatsTable({ days }: { days: DayStat[] }) {
  const rows = days.filter((day) => day.counted).reverse()
  return (
    <details className="group mt-6 border-t border-(--border)/60 pt-4">
      <summary className="cursor-pointer text-sm font-medium text-[#7D3A52] hover:underline">
        הצגת הנתונים בטבלה
      </summary>
      <table className="mt-4 w-full text-sm">
        <thead>
          <tr className="border-b border-(--border) text-right text-(--muted)">
            <th className="py-2 font-medium">תאריך</th>
            <th className="py-2 font-medium">מבקרות</th>
            <th className="py-2 font-medium">צפיות</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((day) => (
            <tr key={day.day} className="border-b border-(--border)/40">
              <td className="py-2 text-(--foreground)">{formatDayLabel(day.day)}</td>
              <td className="py-2 font-semibold text-(--foreground)">{formatNumber(day.visitors)}</td>
              <td className="py-2 text-(--muted)">{formatNumber(day.views)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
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

  // Two periods' worth, so the 7- and 30-day tiles can compare with the period before.
  const { data, error } = await createAdminClient()
    .from('site_daily_views')
    .select('day, views, visitors')
    .eq('user_id', userId)
    .gte('day', israelDate(DAYS_SHOWN * 2 - 1))

  if (error) {
    console.error('[SiteStatsPage] failed to load site_daily_views:', error.message)
  }

  const byDay = new Map((data ?? []).map((row) => [row.day, row]))
  // Oldest first, every day present.
  const allDays: DayStat[] = Array.from({ length: DAYS_SHOWN * 2 }, (_, index) => {
    const day = israelDate(DAYS_SHOWN * 2 - 1 - index)
    const row = byDay.get(day)
    return { day, views: row?.views ?? 0, visitors: row?.visitors ?? 0, counted: day >= COUNTING_START }
  })

  const days = allDays.slice(-DAYS_SHOWN)
  const today = days.slice(-1)
  const lastWeek = days.slice(-7)

  /** The previous period's visitors, or null while any of it predates counting. */
  function previousVisitors(length: number): number | null {
    const previous = allDays.slice(-length * 2, -length)
    return previous.every((day) => day.counted) ? sum(previous, 'visitors') : null
  }

  const hasAnyData = days.some((day) => day.views > 0)
  const countingIsRecent = days.some((day) => !day.counted)

  return (
    <div className="animate-fade-in">
      <div className="mx-auto max-w-5xl space-y-6 px-6 py-8 md:px-10 md:py-12">
        <PageHeader />

        {countingIsRecent ? <CountingStartNotice /> : null}

        <div className="grid gap-4 sm:grid-cols-3">
          <StatTile
            label="היום"
            featured
            visitors={sum(today, 'visitors')}
            views={sum(today, 'views')}
            previousVisitors={previousVisitors(1)}
          />
          <StatTile
            label="7 ימים אחרונים"
            visitors={sum(lastWeek, 'visitors')}
            views={sum(lastWeek, 'views')}
            previousVisitors={previousVisitors(7)}
          />
          <StatTile
            label="30 ימים אחרונים"
            visitors={sum(days, 'visitors')}
            views={sum(days, 'views')}
            previousVisitors={previousVisitors(30)}
          />
        </div>

        <div className="rounded-2xl border border-(--border) bg-white/80 p-5 md:p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-base font-semibold text-(--foreground)">מבקרות בכל יום</h2>
            <p className="text-xs text-(--muted)">30 הימים האחרונים · מעבר עם העכבר על יום מציג את הפרטים</p>
          </div>

          {hasAnyData ? (
            <>
              <VisitorsChart days={days} />
              <StatsTable days={days} />
            </>
          ) : (
            <div className="mt-6 flex flex-col items-center gap-3 rounded-xl border border-dashed border-(--border) px-6 py-12 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#7D3A52]/10 text-[#7D3A52]">
                <BarChart3 className="h-5 w-5" />
              </div>
              <p className="font-semibold text-(--foreground)">עדיין אין כניסות לספור</p>
              <p className="max-w-sm text-sm text-(--muted)">
                הספירה התחילה ב-{COUNTING_START_LABEL}. ברגע שמישהו ייכנס לאתר שלך זה יופיע כאן.
              </p>
            </div>
          )}
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-(--border)/70 bg-(--dashboard-surface) px-5 py-4">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-(--muted)" />
          <ul className="space-y-1.5 text-xs leading-relaxed text-(--muted)">
            <li>
              <span className="font-semibold text-(--foreground)">מבקרת</span> = דפדפן אחד ביום. מי שנכנסת כמה פעמים
              באותו יום נספרת פעם אחת (מטלפון וממחשב — פעמיים).
            </li>
            <li>
              <span className="font-semibold text-(--foreground)">צפיות</span> = כל עמוד שנפתח באתר. רענון של אותו עמוד
              לא נספר שוב.
            </li>
            <li>הכניסות שלך לאתר שלך, כשאת מחוברת לדשבורד, לא נספרות. גם רובוטים של גוגל וכדומה לא נספרים.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
