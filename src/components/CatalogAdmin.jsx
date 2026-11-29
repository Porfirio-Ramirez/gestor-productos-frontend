import { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import NavBar from './NavBar'
import Modal from './Modal'
import NameForm from './NameForm'
import ConfirmDialog from './ConfirmDialog'
import { useToast } from '../context/useToast'

function CatalogAdmin({
  title,
  itemLabel,
  fetchItems,
  createItem,
  updateItem,
  deleteItem,
}) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [showForm, setShowForm] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [itemToDelete, setItemToDelete] = useState(null)
  const { showToast } = useToast()

  useEffect(() => {
    loadItems()
  }, [])

  async function loadItems() {
    try {
      const data = await fetchItems()
      setItems(data)
      setError('')
    } catch {
      setError('Could not load the list')
    } finally {
      setLoading(false)
    }
  }

  function handleOpenCreateForm() {
    setEditingItem(null)
    setShowForm(true)
  }

  function handleOpenEditForm(item) {
    setEditingItem(item)
    setShowForm(true)
  }

  function handleCancelForm() {
    setShowForm(false)
    setEditingItem(null)
  }

  async function handleFormSubmit(data) {
    if (editingItem) {
      await updateItem(editingItem.id, data)
      showToast(`The ${itemLabel} was updated`)
    } else {
      await createItem(data)
      showToast(`The ${itemLabel} was created`)
    }
    setShowForm(false)
    setEditingItem(null)
    loadItems()
  }

  async function handleConfirmDelete() {
    try {
      await deleteItem(itemToDelete.id)
      await loadItems()
      showToast(`The ${itemLabel} was deleted`)
    } catch (err) {
      if (err.response?.status === 409) {
        showToast(
          `"${itemToDelete.name}" cannot be deleted because it has associated products`,
          'error'
        )
      } else {
        showToast('Could not delete', 'error')
      }
    } finally {
      setItemToDelete(null)
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-white via-page to-white px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <NavBar />

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-4xl font-bold text-ink">{title}</h1>
          <button
            onClick={handleOpenCreateForm}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
          >
            <Plus className="size-4" />
            New {itemLabel}
          </button>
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
            <table className="w-full min-w-[28rem] text-left">
              <thead>
                <tr className="bg-brand-50 text-sm font-semibold text-ink">
                  <th scope="col" className="px-6 py-4">Name</th>
                  <th scope="col" className="w-64 px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-t border-brand-100">
                    <td className="px-6 py-4 text-ink">{item.name}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleOpenEditForm(item)}
                          aria-label={`Edit ${item.name}`}
                          className="rounded-xl border border-brand-500 px-4 py-2 text-sm font-semibold text-brand-600 transition hover:bg-brand-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setItemToDelete(item)}
                          aria-label={`Delete ${item.name}`}
                          className="rounded-xl border border-accent bg-accent/5 px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {items.length === 0 && (
                  <tr>
                    <td colSpan={2} className="px-6 py-8 text-center text-muted">
                      No records yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showForm && (
        <Modal onClose={handleCancelForm}>
          <NameForm
            title={editingItem ? `Edit ${itemLabel}` : `New ${itemLabel}`}
            initialName={editingItem?.name}
            onSubmit={handleFormSubmit}
            onCancel={handleCancelForm}
          />
        </Modal>
      )}

      {itemToDelete && (
        <ConfirmDialog
          title={`Delete ${itemLabel}`}
          message={`Are you sure you want to delete "${itemToDelete.name}"? This action cannot be undone.`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setItemToDelete(null)}
        />
      )}
    </div>
  )
}

export default CatalogAdmin