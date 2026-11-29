import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { ShoppingCart, Check, X, Loader2 } from 'lucide-react'
import { verifyEmail } from '../api/auth'
import AuthBackdrop from '../components/AuthBackdrop'

function VerifyEmail() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const [status, setStatus] = useState(token ? 'loading' : 'error')

  useEffect(() => {
    if (!token) return

    verifyEmail(token)
      .then(() => setStatus('success'))
      .catch(() => setStatus('error'))
  }, [token])

  return (
    <AuthBackdrop>
      <div className="rounded-3xl bg-white p-10 text-center shadow-xl shadow-brand-200/50">
        <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl bg-brand-100 text-brand-500">
          <ShoppingCart className="size-8" />
        </div>

        {status === 'loading' && (
          <div role="status">
            <Loader2 className="mx-auto mb-4 size-14 animate-spin text-brand-500" />
            <p className="text-lg text-muted">Verifying your email...</p>
          </div>
        )}

        {status === 'success' && (
          <>
            <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-green-500 text-white">
              <Check className="size-8" strokeWidth={3} />
            </div>
            <h1 className="text-3xl font-bold text-ink">Email verified!</h1>
            <p className="mt-2 mb-8 text-muted">
              Your account is ready, you can now sign in
            </p>
            <Link
              to="/login"
              className="block w-full rounded-full bg-brand-500 py-3.5 font-semibold text-white transition hover:bg-brand-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
            >
              Sign in
            </Link>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-red-500 text-white">
              <X className="size-8" strokeWidth={3} />
            </div>
            <h1 className="text-3xl font-bold text-ink">Verification failed</h1>
            <p className="mt-2 mb-8 text-muted">
              The link is invalid or has already expired.
            </p>
            <Link
              to="/login"
              className="text-sm font-medium text-brand-500 hover:underline"
            >
              Back to sign in
            </Link>
          </>
        )}
      </div>
    </AuthBackdrop>
  )
}

export default VerifyEmail