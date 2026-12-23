import '../toggleSidebar.js'
import '../cart/toggleCart.js'
import { setupCart } from '../cart/setupCart.js'
import { getElement } from '../utils.js'
import setupStore from '../store.js'
import displayProducts from '../displayProducts.js'
import search from '../filters/search.js'
import companies from '../filters/companies.js'
import price from '../filters/price.js'

const init = async () => {
  const store = await setupStore()
  const container = getElement('.products-container')
  displayProducts(store, container)
  setupCart(store)
  search(store, container)
  companies(store, container)
  price(store, container)
}

init()
