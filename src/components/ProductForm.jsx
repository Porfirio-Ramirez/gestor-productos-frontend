import { useState, useEffect } from 'react'
import { ChevronDown, X } from 'lucide-react'
import { getCategories } from '../api/categories'
import { getBrands } from '../api/brands'

const labelClass = 'mb-1.5 block text-sm font-semibold text-ink'
const fieldBase =
  'w-full rounded-xl border border-brand-200 bg-white px-4 py-3 placeholder:text-muted/70 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15'

function ProductForm({ initialData, onSubmit, onCancel }) {
  const [name, setName] = useState(initialData?.name || '')
  const [description, setDescription] = useState(initialData?.description || '')
  const [price, setPrice] = useState(initialData?.price || '')
  const [stock, setStock] = useState(initialData?.stock || '')
  const [categoryId, setCategoryId] = useState(initialData?.categoryId || '')
  const [brandId, setBrandId] = useState(initialData?.brandId || '')

  const [categories, setCategories] = useState([])
  const [brands, setBrands] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadOptions() {
      try {
        const [categoriesData, brandsData] = await Promise.all([
          getCategories(),
          getBrands(),
        ])
        setCategories(categoriesData)
        setBrands(brandsData)
      } catch {
        setError('Could not load the categories and brands')
      }
    }

    loadOptions()
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    try {
      await onSubmit({
        name,
        description,
        price: parseFloat(price),
        stock: parseInt(stock),
        categoryId: parseInt(categoryId),
        brandId: parseInt(brandId),
      })
    } catch (err) {
      const message =
        err.response?.data?.message || 'Could not save the product'
      setError(message)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-[min(34rem,calc(100vw-2rem))] bg-white p-8"
    >
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-ink">
          {initialData ? 'Edit product' : 'New product'}
        </h2>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close"
          className="flex size-9 items-center justify-center rounded-full bg-brand-50 text-muted transition hover:bg-brand-100 hover:text-ink focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="space-y-5">
        <div>
          <label htmlFor="product-name" className={labelClass}>Name</label>
          <input
            id="product-name"
            type="text"
            placeholder="e.g. Oster blender"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`${fieldBase} text-ink`}
            required
          />
        </div>

        <div>
          <label htmlFor="product-description" className={labelClass}>Description</label>
          <textarea
            id="product-description"
            rows={4}
            placeholder="Describe the product, its features, etc."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={`${fieldBase} resize-y text-ink`}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="product-price" className={labelClass}>Price</label>
            <div className="flex overflow-hidden rounded-xl border border-brand-200 bg-white focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/15">
              <span className="flex items-center bg-brand-50 px-3.5 text-muted">$</span>
              <input
                id="product-price"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full min-w-0 bg-transparent px-3 py-3 text-ink placeholder:text-muted/70 focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="product-stock" className={labelClass}>Stock</label>
            <input
              id="product-stock"
              type="number"
              placeholder="Available quantity"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className={`${fieldBase} text-ink`}
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="product-category" className={labelClass}>Category</label>
          <div className="relative">
            <select
              id="product-category"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className={`${fieldBase} appearance-none pr-10 ${
                categoryId ? 'text-ink' : 'text-muted'
              }`}
              required
            >
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id} className="text-ink">
                  {category.name}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          </div>
        </div>

        <div>
          <label htmlFor="product-brand" className={labelClass}>Brand</label>
          <div className="relative">
            <select
              id="product-brand"
              value={brandId}
              onChange={(e) => setBrandId(e.target.value)}
              className={`${fieldBase} appearance-none pr-10 ${
                brandId ? 'text-ink' : 'text-muted'
              }`}
              required
            >
              <option value="">Select a brand</option>
              {brands.map((brand) => (
                <option key={brand.id} value={brand.id} className="text-ink">
                  {brand.name}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          </div>
        </div>

        {error && (
          <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </p>
        )}
      </div>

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

export default ProductForm