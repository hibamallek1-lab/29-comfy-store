import { allProductsUrl, getStorageItem, setStorageItem } from './utils.js'
import fetchProducts from './fetchProducts.js'

let store = getStorageItem('store')

const setupStore = async () => {
  if (store.length === 0) {
    store = await fetchProducts(allProductsUrl)
    setStorageItem('store', store)
  }
  return store
}

export default setupStore
