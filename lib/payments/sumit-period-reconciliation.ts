import { createAdminClient } from '@/lib/supabase/admin'
import { SupabaseBillingRepository } from './repository'
import { SumitProvider } from './providers/sumit/sumit-provider'

/**
 * SUMIT auto-renews recurring subscriptions on its own schedule
 * (`Date_NextBilling`) with no webhook to tell this app it happened (see
 * docs/payments-architecture.md's SUMIT PaymentsJS section — "period-end
 * reconciliation is a follow-up cron using getSubscription / listforcustomer",
 * which this is). Without this sweep, `subscriptions.current_period_end`
 * stays frozen at whatever was computed locally when the subscription was
 * first created (now + one billing interval) — a customer SUMIT keeps
 * successfully billing would eventually read as lapsed to
 * `hasActiveSubscription` (subscription-service.ts) the instant that stale
 * date passes.
 *
 * Deliberately narrow: only syncs `current_period_end` / `next_payment_at`
 * from SUMIT's `Date_NextBilling`. Never touches `status` from SUMIT's
 * response — `RECURRING_STATUS_MAP` in sumit-mapper.ts is documented as
 * unreliable in practice (every real item observed so far reports
 * `Status: 1` regardless of health); status stays driven by the existing
 * explicit paths (checkout completion, `cancelSubscription`).
 */
const RECONCILE_LOOKAHEAD_MS = 2 * 24 * 60 * 60 * 1000

export async function reconcileSumitSubscriptionPeriods(): Promise<{
  checked: number
  updated: number
  failed: number
}> {
  const admin = createAdminClient()
  const repository = new SupabaseBillingRepository(admin)
  const provider = new SumitProvider()

  // Only subscriptions whose stored billing date is close or already past —
  // `Date_NextBilling` can't move before SUMIT actually bills, so polling every
  // subscription nightly just burns the SUMIT API-call quota (≈210 calls/month
  // at 7 subscriptions, flagged at 80% on 2026-10-30).
  const dueBy = new Date(Date.now() + RECONCILE_LOOKAHEAD_MS).toISOString()

  const { data, error } = await admin
    .from('subscriptions')
    .select('id, provider_subscription_id, current_period_end')
    .eq('provider', 'sumit')
    .eq('payment_type', 'recurring')
    .eq('status', 'active')
    // A cancelled-at-period-end row's SUMIT item is already cancelled; its
    // period end is the paid-through date and must not be resynced.
    .eq('cancel_at_period_end', false)
    .or(`current_period_end.is.null,current_period_end.lte.${dueBy}`)

  if (error) throw new Error(`failed to list active sumit subscriptions: ${error.message}`)

  // Only rows created by the real recurring flow encode `customerId:recurringItemId`
  // (see buildSumitSubscriptionId/parseSumitSubscriptionId in sumit-mapper.ts) —
  // a still-pending row's id is the local `sub_...` placeholder, which SUMIT
  // has never heard of.
  const rows = ((data ?? []) as {
    id: string
    provider_subscription_id: string | null
    current_period_end: string | null
  }[]).filter(
    (row) =>
      typeof row.provider_subscription_id === 'string' &&
      row.provider_subscription_id.includes(':')
  )

  let updated = 0
  let failed = 0

  for (const row of rows) {
    try {
      const remote = await provider.getSubscription(row.provider_subscription_id as string)
      if (remote.nextPaymentAt && remote.nextPaymentAt !== row.current_period_end) {
        await repository.updateSubscription(row.id, {
          periodEnd: remote.nextPaymentAt,
          nextPaymentAt: remote.nextPaymentAt,
        })
        updated += 1
      }
    } catch (err) {
      failed += 1
      console.error('[payments][sumit-period-reconciliation] failed', {
        subscriptionId: row.id,
        message: err instanceof Error ? err.message : String(err),
      })
    }
  }

  return { checked: rows.length, updated, failed }
}

/**
 * A subscription the customer cancelled stays `active` with
 * `cancel_at_period_end` until the period she paid for is over (see
 * PaymentService.cancelSubscription). Access already ends at
 * `current_period_end` via `hasActiveSubscriptionLike`; this sweep only
 * makes the stored status say so, for the places that filter on
 * `status = 'active'` alone (sitemap, reminder emails, admin lists).
 */
export async function expireEndedCancelledSubscriptions(): Promise<{ expired: number }> {
  const admin = createAdminClient()
  const { data, error } = await admin
    .from('subscriptions')
    .update({ status: 'cancelled' })
    .eq('status', 'active')
    .eq('cancel_at_period_end', true)
    .lt('current_period_end', new Date().toISOString())
    .select('id')

  if (error) throw new Error(`failed to expire ended cancelled subscriptions: ${error.message}`)
  return { expired: data?.length ?? 0 }
}
