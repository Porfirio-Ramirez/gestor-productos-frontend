import { useState } from 'react'
import { useSearchParams, useNavigate, Link } from 'react-router-dom'
import { ShoppingCart, Lock, Eye, EyeOff } from 'lucide-react'
import { resetPassword } from '../api/auth'
import { useToast } from '../context/useToast'
import AuthBackdrop from '../components/AuthBackdrop'
import PasswordRequirements from '../components/PasswordRequirements'
import { isPasswordValid } from '../utils/passwordRules'

function ResetPassword() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const { showToast } = useToast()

  const passwordsMismatch =
    confirmPassword.length > 0 && newPassword !== confirmPassword

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!isPasswordValid(newPassword)) {
      setError('Please meet all the password requirements')
      return
    }

    if (newPassword !== confirmPassword) {
      return
    }

    const token = searchParams.get('token')

    try {
      await resetPassword(token, newPassword, confirmPassword)
      showToast('Password updated. You can now sign in.')
      navigate('/login')
    } catch (err) {
      const data = err.response?.data
      const fieldErrors = data?.errors ? Object.values(data.errors).join(' ') : ''
      setError(fieldErrors || data?.message || 'The password could not be reset.')
    }
  }

  return (
    <AuthBackdrop>
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl bg-white p-10 shadow-xl shadow-brand-200/50"
      >
        <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-brand-100 text-brand-500">
          <ShoppingCart className="size-8" />
        </div>

        <h1 className="text-center text-3xl font-bold text-ink">
          New password
        </h1>
        <p className="mt-2 mb-8 text-center text-muted">
          Create a new password for your account
        </p>

        <div className="mb-4">
          <div className="relative">
            <label htmlFor="newPassword" className="sr-only">New password</label>
            <Lock className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
            <input
              id="newPassword"
              type={showNewPassword ? 'text' : 'password'}
              placeholder="New password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full rounded-2xl border border-brand-200 bg-white py-3.5 pl-12 pr-12 text-ink placeholder:text-muted/70 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15"
              required
            />
            <button
              type="button"
              onClick={() => setShowNewPassword(!showNewPassword)}
              aria-label={showNewPassword ? 'Hide new password' : 'Show new password'}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-brand-600"
            >
              {showNewPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </button>
          </div>
          {newPassword.length > 0 && <PasswordRequirements password={newPassword} />}
        </div>

        <div className="mb-5">
          <div className="relative">
            <label htmlFor="confirmPassword" className="sr-only">Confirm password</label>
            <Lock className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
            <input
              id="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              aria-invalid={passwordsMismatch}
              aria-describedby={passwordsMismatch ? 'confirm-error' : undefined}
              className={`w-full rounded-2xl border bg-white py-3.5 pl-12 pr-12 text-ink placeholder:text-muted/70 focus:outline-none focus:ring-4 ${
                passwordsMismatch
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15'
                  : 'border-brand-200 focus:border-brand-500 focus:ring-brand-500/15'
              }`}
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              aria-label={showConfirmPassword ? 'Hide confirmation' : 'Show confirmation'}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-brand-600"
            >
              {showConfirmPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </button>
          </div>
          {passwordsMismatch && (
            <p id="confirm-error" className="mt-2 pl-1 text-sm text-red-600">
              Passwords do not match
            </p>
          )}
        </div>

        {error && (
          <p role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-full bg-brand-500 py-3.5 font-semibold text-white transition hover:bg-brand-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
        >
          Reset password
        </button>

        <p className="mt-6 text-center text-sm">
          <Link to="/login" className="font-medium text-brand-500 hover:underline">
            Back to sign in
          </Link>
        </p>
      </form>
    </AuthBackdrop>
  )
}

export default ResetPassword