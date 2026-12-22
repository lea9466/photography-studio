import { NextRequest, NextResponse } from 'next/server'
import { authorizeCronRequest } from '@/lib/cron/authorize'
import { runTrialEndingReminders } from '@/lib/trial/trial-ending-reminders'
import { runTrialExpiredNotifications } from '@/lib/trial/trial-expired-notifications'
import { runOneTimePaymentReminders } from '@/lib/subscriptions/one-time-payment-reminders'
import { runOneTimePaymentExpiredNotifications } from '@/lib/subscriptions/one-time-payment-expired-notifications'
import { suspendCustomDomainsWithLapsedEntitlement } from '@/lib/domains/custom-domain-suspension'
import { runClientGalleryLifecycle } from '@/lib/private-galleries/client-gallery-lifecycle'
import { suspendClientGalleriesWithLapsedSubscription } from '@/lib/private-galleries/gallery-suspension'
import {
  expireEndedCancelledSubscriptions,
  reconcileSumitSubscriptionPeriods,
} from '@/lib/payments/sumit-period-reconciliation'

export const dynamic = 'force-dynamic'
export const revalidate = 0

function cronJson(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
    },
  })
}

export async function GET(request: NextRequest) {
  if (!authorizeCronRequest(request.headers.get('authorization'))) {
    return cronJson({ error: 'Unauthorized' }, 401)
  }

  // Two independent jobs, each behind its own flag — a failure in one must
  // not block the other from running.
  let reminders: Record<string, unknown> = { error: 'did not run' }
  let expired: Record<string, unknown> = { error: 'did not run' }
  let hadFailure = false

  try {
    const result = await runTrialEndingReminders()
    reminders = {
      enabled: result.enabled,
      mode: result.mode,
      status: result.status,
      candidates: result.candidates,
      claimed: result.claimed,
      sent: result.sent,
      skipped: result.skipped,
      failed: result.failed,
    }
  } catch (error) {
    hadFailure = true
    console.error('[trial-ending-reminders] cron failed', {
      reason: error instanceof Error ? error.name : 'unknown',
    })
  }

  try {
    const result = await runTrialExpiredNotifications()
    expired = {
      enabled: result.enabled,
      status: result.status,
      candidates: result.candidates,
      claimed: result.claimed,
      sent: result.sent,
      skipped: result.skipped,
      failed: result.failed,
    }
  } catch (error) {
    hadFailure = true
    console.error('[trial-expired-notifications] cron failed', {
      reason: error instanceof Error ? error.name : 'unknown',
    })
  }

  // Same independent-jobs pattern as the two trial jobs above — one-time
  // payment (דיירקט) reminder/expiry emails, each behind its own flag.
  let oneTimeReminders: Record<string, unknown> = { error: 'did not run' }
  let oneTimeExpired: Record<string, unknown> = { error: 'did not run' }

  try {
    const result = await runOneTimePaymentReminders()
    oneTimeReminders = {
      enabled: result.enabled,
      status: result.status,
      candidates: result.candidates,
      claimed: result.claimed,
      sent: result.sent,
      skipped: result.skipped,
      failed: result.failed,
    }
  } catch (error) {
    hadFailure = true
    console.error('[one-time-payment-reminders] cron failed', {
      reason: error instanceof Error ? error.name : 'unknown',
    })
  }

  try {
    const result = await runOneTimePaymentExpiredNotifications()
    oneTimeExpired = {
      enabled: result.enabled,
      status: result.status,
      candidates: result.candidates,
      claimed: result.claimed,
      sent: result.sent,
      skipped: result.skipped,
      failed: result.failed,
    }
  } catch (error) {
    hadFailure = true
    console.error('[one-time-payment-expired-notifications] cron failed', {
      reason: error instanceof Error ? error.name : 'unknown',
    })
  }

  // Reconciliation for the custom-domain suspension direction — see
  // lib/domains/custom-domain-suspension.ts's doc comment for why this has
  // no single trigger moment and needs a periodic sweep (unlike reactivation,
  // which happens synchronously wherever entitlement is granted).
  let customDomainSuspension: Record<string, unknown> = { error: 'did not run' }

  try {
    const result = await suspendCustomDomainsWithLapsedEntitlement()
    customDomainSuspension = {
      checked: result.checked,
      suspended: result.suspended,
      reactivated: result.reactivated,
    }
  } catch (error) {
    hadFailure = true
    console.error('[custom-domain-suspension] cron failed', {
      reason: error instanceof Error ? error.name : 'unknown',
    })
  }

  // Client-gallery lifecycle: 14/3/1-day deletion warnings + permanent
  // deletion for free/pass galleries once their fixed-length life is up, plus
  // grandfathered pass housekeeping, abandoned unpaid pass credits, and final
  // warning + permanent deletion for subscription galleries suspended too
  // long on a lapsed subscription (docs/private-gallery-lifecycle-plan.md).
  let clientGalleryLifecycle: Record<string, unknown> = { error: 'did not run' }

  try {
    clientGalleryLifecycle = await runClientGalleryLifecycle()
  } catch (error) {
    hadFailure = true
    console.error('[client-gallery-lifecycle] cron failed', {
      reason: error instanceof Error ? error.name : 'unknown',
    })
  }

  // Reconciliation for the private-gallery suspension direction — a lapsed
  // subscription past its 15-day grace suspends the studio's client galleries
  // (see lib/private-galleries/gallery-suspension.ts). Reactivation is
  // synchronous wherever a subscription is (re)granted.
  let clientGallerySuspension: Record<string, unknown> = { error: 'did not run' }

  try {
    const result = await suspendClientGalleriesWithLapsedSubscription()
    clientGallerySuspension = { checked: result.checked, suspended: result.suspended }
  } catch (error) {
    hadFailure = true
    console.error('[client-gallery-suspension] cron failed', {
      reason: error instanceof Error ? error.name : 'unknown',
    })
  }

  // Period-end reconciliation for real SUMIT recurring subscriptions — SUMIT
  // renews these on its own (`Date_NextBilling`) with no webhook to tell us,
  // so without this sweep `current_period_end` stays frozen at the value
  // computed when the subscription was first created and a genuinely-renewed
  // customer would eventually read as lapsed. See
  // lib/payments/sumit-period-reconciliation.ts.
  let sumitPeriodReconciliation: Record<string, unknown> = { error: 'did not run' }

  try {
    const result = await reconcileSumitSubscriptionPeriods()
    sumitPeriodReconciliation = {
      checked: result.checked,
      updated: result.updated,
      failed: result.failed,
    }
  } catch (error) {
    hadFailure = true
    console.error('[sumit-period-reconciliation] cron failed', {
      reason: error instanceof Error ? error.name : 'unknown',
    })
  }

  // Subscriptions cancelled by the customer keep running until the period she
  // paid for ends; once it has, mark them cancelled.
  let cancelledSubscriptionExpiry: Record<string, unknown> = { error: 'did not run' }

  try {
    cancelledSubscriptionExpiry = await expireEndedCancelledSubscriptions()
  } catch (error) {
    hadFailure = true
    console.error('[cancelled-subscription-expiry] cron failed', {
      reason: error instanceof Error ? error.name : 'unknown',
    })
  }

  const body = {
    ok: !hadFailure,
    reminders,
    expired,
    oneTimeReminders,
    oneTimeExpired,
    customDomainSuspension,
    clientGalleryLifecycle,
    clientGallerySuspension,
    sumitPeriodReconciliation,
    cancelledSubscriptionExpiry,
  }
  console.info('[trial-ending-reminders] cron response', body)
  return cronJson(body, hadFailure ? 500 : 200)
}

export async function POST(request: NextRequest) {
  return GET(request)
}
