import { ChevronDown } from 'lucide-react'

function UserRow({ user, onToggleStatus, onDelete, onRoleChange }) {
  return (
    <tr className="border-t border-brand-100">
      <td className="px-6 py-4 text-ink">{user.email}</td>

      <td className="px-6 py-4">
        <div className="relative w-36">
          <select
            value={user.role}
            onChange={(e) => onRoleChange(user, e.target.value)}
            aria-label={`Role for ${user.email}`}
            className="w-full appearance-none rounded-xl border border-brand-200 bg-white py-2.5 pl-4 pr-10 text-sm text-ink focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15"
          >
            <option value="USER">User</option>
            <option value="ADMIN">Admin</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
        </div>
      </td>

      <td className="px-6 py-4">
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${
            user.enabled
              ? 'bg-green-50 text-green-700'
              : 'bg-red-50 text-red-600'
          }`}
        >
          <span
            aria-hidden="true"
            className={`size-2 rounded-full ${
              user.enabled ? 'bg-green-500' : 'bg-red-500'
            }`}
          />
          {user.enabled ? 'Verified' : 'Not verified'}
        </span>
      </td>

      <td className="px-6 py-4">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onToggleStatus(user)}
            aria-label={`${user.enabled ? 'Disable' : 'Enable'} ${user.email}`}
            className="rounded-xl border border-brand-200 px-4 py-2 text-sm font-semibold text-ink transition hover:bg-brand-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20"
          >
            {user.enabled ? 'Disable' : 'Enable'}
          </button>
          <button
            onClick={() => onDelete(user)}
            aria-label={`Delete ${user.email}`}
            className="rounded-xl border border-accent bg-accent/5 px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30"
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  )
}

export default UserRow