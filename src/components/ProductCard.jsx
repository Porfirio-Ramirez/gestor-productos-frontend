import { useAuth } from '../context/useAuth'

function ProductCard({ product, onEdit, onDelete }) {
  const { isAdmin } = useAuth()

  return (
    <article className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-lg shadow-brand-200/40">
      <h2 className="text-xl font-semibold text-ink">{product.name}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {product.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-brand-100/60 px-3 py-1 text-xs font-medium text-brand-700">
          Category: {product.category}
        </span>
        <span className="rounded-full bg-brand-100/60 px-3 py-1 text-xs font-medium text-brand-700">
          Brand: {product.brand}
        </span>
      </div>

      <div className="mt-auto pt-5">
        <p className="text-3xl font-bold text-brand-500">${product.price}</p>
        <p className="mt-1 text-sm text-muted">Stock: {product.stock}</p>
      </div>

      {isAdmin && (
        <div className="mt-5 flex gap-3">
          <button
            onClick={() => onEdit(product)}
            aria-label={`Edit ${product.name}`}
            className="flex-1 rounded-xl border border-brand-500 py-2 text-sm font-semibold text-brand-600 transition hover:bg-brand-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(product)}
            aria-label={`Delete ${product.name}`}
            className="flex-1 rounded-xl border border-accent bg-accent/5 py-2 text-sm font-semibold text-accent transition hover:bg-accent hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30"
          >
            Delete
          </button>
        </div>
      )}
    </article>
  )
}

export default ProductCard