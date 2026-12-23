import displayProducts from '../displayProducts.js'
import { getElement } from '../utils.js'

const search = (store, container) => {
  const form = getElement('.search-form')
  const input = getElement('.search-input')

  form.addEventListener('submit', (e) => {
    e.preventDefault()
  })

  input.addEventListener('keyup', () => {
    const value = input.value.toLowerCase()
    if (!value) {
      displayProducts(store, container)
      return
    }
    const filtered = store.filter((product) =>
      product.name.toLowerCase().includes(value)
    )
    displayProducts(filtered, container)
  })
}

export default search
