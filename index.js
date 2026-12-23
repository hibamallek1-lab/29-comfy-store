import './src/toggleSidebar.js'
import './src/cart/toggleCart.js'
import { setupCart } from './src/cart/setupCart.js'
import { getElement } from './src/utils.js'
import setupStore from './src/store.js'
import displayProducts from './src/displayProducts.js'

const container = getElement('.featured-products .products-container')

const init = async () => {
  const store = await setupStore()
  displayProducts(store.slice(0, 3), container)
  setupCart(store)
}

init()
