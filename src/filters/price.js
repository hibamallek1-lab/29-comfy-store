import displayProducts from '../displayProducts.js'
import { formatPrice, getElement } from '../utils.js'

const price = (store, container) => {
  const priceInput = getElement('.price-filter')
  const priceValue = getElement('.price-value')
  const maxPrice = Math.max(...store.map((product) => product.price))

  priceInput.min = 0
  priceInput.max = maxPrice
  priceInput.value = maxPrice
  priceValue.textContent = `value : ${formatPrice(maxPrice)}`

  priceInput.addEventListener('input', () => {
    const value = Number(priceInput.value)
    priceValue.textContent = `value : ${formatPrice(value)}`
    const filtered = store.filter((product) => product.price <= value)
    displayProducts(filtered, container)
  })
}

export default price
