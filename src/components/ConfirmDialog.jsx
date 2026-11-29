import { Trash2 } from 'lucide-react'
import Modal from './Modal'

function ConfirmDialog({
  title,
  message,
  confirmText = 'Delete',
  onConfirm,
  onCancel,
}) {
  return (
    <Modal onClose={onCancel}>
      <div className="w-[min(26rem,calc(100vw-2rem))] bg-white p-8 text-center">
        <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-accent/15 text-accent">
          <Trash2 className="size-7" />
        </div>

        <h2 className="text-2xl font-bold text-ink">{title}</h2>
        <p className="mt-2 mb-8 text-muted">{message}</p>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 rounded-xl border border-brand-200 py-3 font-semibold text-ink transition hover:bg-brand-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 rounded-xl bg-accent py-3 font-semibold text-white transition hover:brightness-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default ConfirmDialog