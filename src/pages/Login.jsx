import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { ShoppingCart, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { login } from "../api/Auth";
import { useAuth } from "../context/UseAuth";

function Login(){
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    const { saveToken, sessionExpired } = useAuth()
    const navigate = useNavigate()

    async function handleSubmit(event) {
        event.preventDefault()
        setError('')

        try {
            const data = await login(email, password)
            saveToken(data.token)
            navigate('/products')
        } catch (err)  {
             const message = err.response?.data?.message || 'Incorrect email or password'
             setError(message)
        }
    }

    return(
      <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-white via-page to-white px-4 py-16">
        <form
          onSubmit={handleSubmit}
          className="bg-white w-full max-w-md rounded-3xl p-10 shadow-xl shadow-brand-200/50"
        >
          <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-brand-100 text-brand-500">
            <ShoppingCart className="size-8" />
          </div>

          <h1 className="text-center text-3xl font-bold text-ink">
            Welcome back
          </h1>
          <p className="mt-2 mb-8 text-center text-muted">
            Sign in to continue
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

          <div className="relative mb-5">
            <label htmlFor="password" className="sr-only">Password</label>
            <Lock className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-brand-200 bg-white py-3.5 pl-12 pr-12 text-ink placeholder:text-muted/70 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-brand-600"
            >
              {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </button>
          </div>

          {sessionExpired && !error && (
            <p className="mb-4 rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-700">
              Your session expired. Please sign in again to continue.
            </p>
          )}

          {error && (
            <p role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-brand-500 py-3.5 font-semibold text-white transition hover:bg-brand-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
          >
            Sign in
          </button>

          <p className="mt-5 text-center text-sm">
            <Link to="/forgot-password" className="text-brand-500 hover:underline">
              Forgot your password?
            </Link>
          </p>

          <div className="my-6 border-t border-brand-100" />

          <p className="text-center text-sm text-muted">
            Don't have an account?{' '}
            <Link to="/register" className="font-semibold text-accent hover:underline">
              Sign up
            </Link>
          </p>
        </form>
      </div>
    )

}
export default Login