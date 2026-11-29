import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Mail, Lock, Eye, EyeOff, MailCheck } from 'lucide-react'
import { register } from '../api/auth'
import PasswordRequirements from '../components/PasswordRequirements'
import { isPasswordValid } from '../utils/passwordRules'

function Backdrop({ children }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-b from-white via-page to-white px-4 py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 size-96 rounded-full bg-brand-500/25 blur-3xl"
      />
      <div className="relative w-full max-w-md">{children}</div>
    </div>
  )
}

function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const passwordsMismatch =
    confirmPassword.length > 0 && password !== confirmPassword

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!isPasswordValid(password)) {
      setError('Please meet all the password requirements')
      return
    }

    if (password !== confirmPassword) {
      return
    }

    try {
      await register(email, password, confirmPassword)
      setSuccess(true)
    } catch (err) {
      const data = err.response?.data
      const fieldErrors = data?.errors ? Object.values(data.errors).join(' ') : ''
      setError(fieldErrors || data?.message || 'Could not complete the registration')
    }
  }

  if (success) {
    return (
      <Backdrop>
        <div className="rounded-3xl bg-white p-10 text-center shadow-xl shadow-brand-200/50">
          <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-brand-100 text-brand-500">
            <MailCheck className="size-8" />
          </div>
          <h1 className="text-2xl font-bold text-ink">Registration successful!</h1>
          <p className="mt-2 mb-8 text-muted">
            Check your email to verify your account before logging in.
          </p>
          <Link
            to="/login"
            className="block w-full rounded-full bg-brand-500 py-3.5 font-semibold text-white transition hover:bg-brand-600"
          >
            Go to sign in
          </Link>
        </div>
      </Backdrop>
    )
  }

  const inputType = showPassword ? 'text' : 'password'

  return (
    <Backdrop>
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl bg-white p-10 shadow-xl shadow-brand-200/50"
      >
        <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-brand-100 text-brand-500">
          <ShoppingCart className="size-8" />
        </div>

        <h1 className="text-center text-3xl font-bold text-ink">
          Create account
        </h1>
        <p className="mt-2 mb-8 text-center text-muted">
          Sign up to start shopping
        </p>

        <div className="relative mb-4">
          <label htmlFor="email" className="sr-only">Email</label>
          <Mail className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input
            id="email"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-2xl border border-brand-200 bg-white py-3.5 pl-12 pr-4 text-ink placeholder:text-muted/70 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15"
            required
          />
        </div>

        <div className="mb-4">
          <div className="relative">
            <label htmlFor="password" className="sr-only">Password</label>
            <Lock className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
            <input
              id="password"
              type={inputType}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-brand-200 bg-white py-3.5 pl-12 pr-12 text-ink placeholder:text-muted/70 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide passwords' : 'Show passwords'}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-brand-600"
            >
              {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </button>
          </div>
          {password.length > 0 && <PasswordRequirements password={password} />}
        </div>

        <div className="mb-5">
          <div className="relative">
            <label htmlFor="confirmPassword" className="sr-only">Confirm password</label>
            <Lock className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
            <input
              id="confirmPassword"
              type={inputType}
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              aria-invalid={passwordsMismatch}
              aria-describedby={passwordsMismatch ? 'confirm-error' : undefined}
              className={`w-full rounded-2xl border bg-white py-3.5 pl-12 pr-4 text-ink placeholder:text-muted/70 focus:outline-none focus:ring-4 ${
                passwordsMismatch
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15'
                  : 'border-brand-200 focus:border-brand-500 focus:ring-brand-500/15'
              }`}
              required
            />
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
          Create account
        </button>

        <p className="mt-6 text-center text-sm text-muted">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand-500 hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </Backdrop>
  )
}

export default Register