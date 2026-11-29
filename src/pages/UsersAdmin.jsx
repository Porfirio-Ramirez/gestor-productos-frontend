import { useState, useEffect } from 'react'
import { Search } from 'lucide-react'
import {
  getUsers,
  searchUserByEmail,
  updateUserStatus,
  updateUserRole,
  deleteUser,
} from '../api/users'
import UserRow from '../components/UserRow'
import ConfirmDialog from '../components/ConfirmDialog'
import { useToast } from '../context/useToast'
import NavBar from '../components/NavBar'

function UsersAdmin() {
  const [users, setUsers] = useState([])
  const [searchEmail, setSearchEmail] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [userToDelete, setUserToDelete] = useState(null)
  const { showToast } = useToast()

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchEmail.trim() === '') {
        loadUsers()
      } else {
        searchByEmail(searchEmail)
      }
    }, 400)

    return () => clearTimeout(timeoutId)
  }, [searchEmail])

  async function loadUsers() {
    setLoading(true)
    setError('')
    try {
      const data = await getUsers()
      setUsers(data)
    } catch {
      setError('Could not load the users')
    } finally {
      setLoading(false)
    }
  }

  async function searchByEmail(email) {
    setLoading(true)
    setError('')
    try {
      const user = await searchUserByEmail(email)
      setUsers([user])
    } catch {
      setUsers([])
      setError('User not found')
    } finally {
      setLoading(false)
    }
  }

  async function handleToggleStatus(user) {
    try {
      await updateUserStatus(user.id, !user.enabled)
      showToast(user.enabled ? 'Account disabled' : 'Account enabled')
      loadUsers()
    } catch {
      showToast('Could not update the user status', 'error')
    }
  }

  async function handleRoleChange(user, newRole) {
    try {
      await updateUserRole(user.id, newRole)
      showToast(`Role of ${user.email} changed to ${newRole}`)
      loadUsers()
    } catch {
      showToast('Could not update the user role', 'error')
    }
  }

  function handleAskDelete(user) {
    setUserToDelete(user)
  }

  async function handleConfirmDelete() {
    try {
      await deleteUser(userToDelete.id)
      showToast('User deleted')
      loadUsers()
    } catch {
      showToast('Could not delete the user', 'error')
    } finally {
      setUserToDelete(null)
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-white via-page to-white px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <NavBar />

        <h1 className="mb-6 text-4xl font-bold text-ink">Users</h1>

        <div className="relative mb-6">
          <label htmlFor="user-search" className="sr-only">
            Search users by email
          </label>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input
            id="user-search"
            type="email"
            placeholder="Search by email..."
            value={searchEmail}
            onChange={(e) => setSearchEmail(e.target.value)}
            className="w-full rounded-2xl border border-brand-200 bg-white py-3.5 pl-12 pr-4 text-ink placeholder:text-muted/70 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15"
          />
        </div>

        {loading && (
          <p role="status" className="mb-6 text-muted">
            Loading...
          </p>
        )}
        {error && (
          <p role="alert" className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </p>
        )}

        {!loading && (
          <div className="overflow-x-auto rounded-2xl bg-white shadow-lg shadow-brand-200/40">
            <table className="w-full min-w-[44rem] text-left">
              <thead>
                <tr className="bg-brand-50 text-sm font-semibold text-ink">
                  <th scope="col" className="px-6 py-4">Email</th>
                  <th scope="col" className="px-6 py-4">Role</th>
                  <th scope="col" className="px-6 py-4">Status</th>
                  <th scope="col" className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <UserRow
                    key={user.id}
                    user={user}
                    onToggleStatus={handleToggleStatus}
                    onRoleChange={handleRoleChange}
                    onDelete={handleAskDelete}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {userToDelete && (
        <ConfirmDialog
          title="Delete user"
          message={`Are you sure you want to delete the account of ${userToDelete.email}? This action cannot be undone.`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setUserToDelete(null)}
        />
      )}
    </div>
  )
}

export default UsersAdmin