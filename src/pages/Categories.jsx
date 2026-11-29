import CatalogAdmin from '../components/CatalogAdmin'
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../api/categories'

function Categories() {
  return (
    <CatalogAdmin
      title="Categories"
      itemLabel="category"
      fetchItems={getCategories}
      createItem={createCategory}
      updateItem={updateCategory}
      deleteItem={deleteCategory}
    />
  )
}

export default Categories