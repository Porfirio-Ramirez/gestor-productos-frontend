import { useState } from 'react'
import { X } from 'lucide-react'

function NameForm({ title, initialName = '', onSubmit, onCancel }) {
  const [name, setName] = useState(initialName)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    try {
      await onSubmit({ name: name.trim() })
    } catch (err) {
      const message =
        err.response?.data?.errors?.name ||
        err.response?.data?.message ||
        'Could not save'
      setError(message)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-[min(26rem,calc(100vw-2rem))] bg-white p-8"
    >
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold capitalize text-ink">{title}</h2>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close"
          className="flex size-9 items-center justify-center rounded-full bg-brand-50 text-muted transition hover:bg-brand-100 hover:text-ink focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20"
        >
          <X className="size-4" />
        </button>
      </div>

      <label htmlFor="catalog-name" className="mb-1.5 block text-sm font-semibold text-ink">
        Name
      </label>
      <input
        id="catalog-name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-ink focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15"
        autoFocus
        required
      />

      {error && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="mt-8 flex justify-end gap-3 border-t border-brand-100 pt-6">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border-brand-500 px-6 py-2.5 font-semibold text-brand-600 transition hover:bg-brand-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-full bg-brand-500 px-7 py-2.5 font-semibold text-white transition hover:bg-brand-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
        >
          Save
        </button>
      </div>
    </form>
  )
}

export default NameForm