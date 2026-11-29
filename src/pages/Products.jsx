import { useState, useEffect } from 'react'
import { ChevronDown, Plus } from 'lucide-react'
import {
  getProducts,
  getProductsByCategory,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../api/products'
import { getCategories } from '../api/categories'
import ProductCard from '../components/ProductCard'
import ProductForm from '../components/ProductForm'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import { useToast } from '../context/useToast'
import NavBar from '../components/NavBar'
import { useAuth } from '../context/useAuth'

function Products() {
  const { isAdmin } = useAuth()
  const { showToast } = useToast()

  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [productToDelete, setProductToDelete] = useState(null)

  useEffect(() => {
    loadCategories()
  }, [])

  useEffect(() => {
    loadProducts()
  }, [selectedCategory])

  async function loadCategories() {
    try {
      const data = await getCategories()
      setCategories(data)
    } catch {
      // si falla, simplemente no mostramos el filtro, no es crítico
    }
  }

  async function loadProducts() {
    setLoading(true)
    setError('')
    try {
      const data = selectedCategory
        ? await getProductsByCategory(selectedCategory)
        : await getProducts()
      setProducts(data)
    } catch {
      setError('Could not load the products')
    } finally {
      setLoading(false)
    }
  }

  function handleOpenCreateForm() {
    setEditingProduct(null)
    setShowForm(true)
  }

  function handleOpenEditForm(product) {
    setEditingProduct(product)
    setShowForm(true)
  }

  function handleCancelForm() {
    setShowForm(false)
    setEditingProduct(null)
  }

  async function handleFormSubmit(productData) {
    if (editingProduct) {
      await updateProduct(editingProduct.id, productData)
      showToast('Product updated')
    } else {
      await createProduct(productData)
      showToast('Product created')
    }
    setShowForm(false)
    setEditingProduct(null)
    loadProducts()
  }

  function handleAskDelete(product) {
    setProductToDelete(product)
  }

  async function handleConfirmDelete() {
    try {
      await deleteProduct(productToDelete.id)
      showToast('Product deleted')
      loadProducts()
    } catch {
      showToast('Could not delete the product', 'error')
    } finally {
      setProductToDelete(null)
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-white via-page to-white px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <NavBar />

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-4xl font-bold text-ink">Products</h1>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <label htmlFor="category-filter" className="sr-only">
                Filter by category
              </label>
              <select
                id="category-filter"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="appearance-none rounded-xl border border-brand-200 bg-white py-2.5 pl-4 pr-10 text-sm font-medium text-ink focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15"
              >
                <option value="">All categories</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
            </div>

            {isAdmin && (
              <button
                onClick={handleOpenCreateForm}
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
              >
                <Plus className="size-4" />
                New product
              </button>
            )}
          </div>
        </div>

        {loading && (
          <p role="status" className="mb-6 text-muted">
            Loading products...
          </p>
        )}
        {error && (
          <p role="alert" className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={handleOpenEditForm}
              onDelete={handleAskDelete}
            />
          ))}
        </div>
      </div>

      {showForm && (
        <Modal onClose={handleCancelForm}>
          <ProductForm
            initialData={editingProduct}
            onSubmit={handleFormSubmit}
            onCancel={handleCancelForm}
          />
        </Modal>
      )}

      {productToDelete && (
        <ConfirmDialog
          title="Delete product"
          message={`Are you sure you want to delete "${productToDelete.name}"? This action cannot be undone.`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setProductToDelete(null)}
        />
      )}
    </div>
  )
}

export default Products