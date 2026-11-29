import CatalogAdmin from '../components/CatalogAdmin'
import {
  getBrands,
  createBrand,
  updateBrand,
  deleteBrand,
} from '../api/brands'

function Brands() {
  return (
    <CatalogAdmin
      title="Brands"
      itemLabel="brand"
      fetchItems={getBrands}
      createItem={createBrand}
      updateItem={updateBrand}
      deleteItem={deleteBrand}
    />
  )
}

export default Brands