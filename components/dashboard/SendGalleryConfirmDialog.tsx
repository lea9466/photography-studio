'use client'

import { ClientEmailDialog } from '@/components/dashboard/ClientEmailDialog'

type SendGalleryConfirmDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Called with the (possibly empty) personal note for the client. */
  onConfirm: (clientNote: string) => void
  pending?: boolean
}

/**
 * Confirmation before a client gallery's FIRST send. The send fixes the
 * gallery's deletion date (photos stay editable). See
 * docs/private-gallery-lifecycle-plan.md §1.ז.
 */
export function SendGalleryConfirmDialog(props: SendGalleryConfirmDialogProps) {
  return (
    <ClientEmailDialog
      {...props}
      title="לשלוח את הגלריה ללקוח?"
      description={
        <>
          מרגע השליחה <strong>תאריך המחיקה של הגלריה נקבע ולא ניתן להאריך אותו</strong>.
          אפשר להמשיך להוסיף ולמחוק תמונות גם אחרי השליחה.
        </>
      }
      confirmLabel="שלח ללקוח"
    />
  )
}
