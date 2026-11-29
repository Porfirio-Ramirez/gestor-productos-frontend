import { useState, useCallback, useMemo, useRef } from 'react'
import { Check, X } from 'lucide-react'
import { ToastContext } from './toastContextInstance'

const typeStyles = {
  success: {
    box: 'bg-green-50 text-green-700',
    icon: 'bg-green-500',
  },
  error: {
    box: 'border-l-4 border-red-500 bg-red-50 text-red-700',
    icon: 'bg-red-500',
  },
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const nextId = useRef(0)

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback(
    (message, type = 'success') => {
      const id = nextId.current++
      setToasts((current) => [...current, { id, message, type }])
      setTimeout(() => dismiss(id), 3500)
    },
    [dismiss]
  )

  const value = useMemo(() => ({ showToast }), [showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}

      <div
        className="fixed right-4 top-4 z-[60] flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-3"
        aria-live="polite"
      >
        {toasts.map((toast) => {
          const styles = typeStyles[toast.type]
          return (
            <div
              key={toast.id}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 shadow-lg shadow-ink/10 ${styles.box}`}
            >
              <span
                aria-hidden="true"
                className={`flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${styles.icon}`}
              >
                {toast.type === 'success' ? (
                  <Check className="size-4" strokeWidth={3} />
                ) : (
                  '!'
                )}
              </span>
              <p className="flex-1 text-sm font-semibold">{toast.message}</p>
              <button
                onClick={() => dismiss(toast.id)}
                aria-label="Dismiss notification"
                className="shrink-0 text-muted transition hover:text-ink"
              >
                <X className="size-4" />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}