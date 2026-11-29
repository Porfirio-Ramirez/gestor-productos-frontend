import { NavLink } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { useAuth } from '../context/useAuth'

const linkClass = ({ isActive }) =>
  `rounded-xl px-4 py-2 text-sm font-semibold transition ${
    isActive
      ? 'bg-brand-500 text-white'
      : 'text-muted hover:bg-brand-50 hover:text-brand-700'
  }`

function NavBar() {
  const { logout, isAdmin, email } = useAuth()

  return (
    <header className="mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-2xl bg-white px-5 py-3 shadow-lg shadow-brand-200/40">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-brand-100 text-brand-500">
            <ShoppingCart className="size-5" />
          </div>
          <span className="text-lg font-semibold text-ink">My Store</span>
        </div>

        <nav aria-label="Main" className="flex flex-wrap items-center gap-1">
          <NavLink to="/products" className={linkClass}>
            Products
          </NavLink>
          {isAdmin && (
            <>
              <NavLink to="/admin/categories" className={linkClass}>
                Categories
              </NavLink>
              <NavLink to="/admin/brands" className={linkClass}>
                Brands
              </NavLink>
              <NavLink to="/admin/users" className={linkClass}>
                Users
              </NavLink>
            </>
          )}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        {email && (
          <span className="max-w-56 truncate text-sm text-muted">{email}</span>
        )}
        <button
          onClick={logout}
          className="rounded-full border border-accent px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30"
        >
          Sign out
        </button>
      </div>
    </header>
  )
}

export default NavBar