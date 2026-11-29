import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Mail, MailCheck } from 'lucide-react'
import { forgotPassword } from '../api/Auth'
import AuthBackdrop from '../components/AuthBackdrop'

function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    await forgotPassword(email)
    setSent(true)
  }

  if (sent) {
    return (
      <AuthBackdrop>
        <div className="rounded-3xl bg-white p-10 text-center shadow-xl shadow-brand-200/50">
          <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-brand-100 text-brand-500">
            <MailCheck className="size-8" />
          </div>
          <h1 className="text-2xl font-bold text-ink">Check your email.</h1>
          <p className="mt-2 mb-8 text-muted">
            If the email exists in our system, we will send you a link to
            reset your password.
          </p>
          <Link
            to="/login"
            className="block w-full rounded-full bg-brand-500 py-3.5 font-semibold text-white transition hover:bg-brand-600"
          >
            Back to sign in
          </Link>
        </div>
      </AuthBackdrop>
    )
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
          Recover password
        </h1>
        <p className="mt-2 mb-8 text-center text-muted">
          We'll send a link to your email
        </p>

        <div className="relative mb-6">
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

        <button
          type="submit"
          className="w-full rounded-full bg-brand-500 py-3.5 font-semibold text-white transition hover:bg-brand-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
        >
          Send link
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

export default ForgotPassword