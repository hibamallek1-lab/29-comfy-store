import '../toggleSidebar.js'
import '../cart/toggleCart.js'
import { setupCart } from '../cart/setupCart.js'
import { formatPrice, getElement, singleProductUrl } from '../utils.js'
import fetchProducts from '../fetchProducts.js'

const container = getElement('.single-product')

const displayProduct = (product) => {
  const { id, name, price, image, company, description, colors } = product
  document.title = `${name.toUpperCase()} | Comfy`
  container.innerHTML = `<img src="${image}" alt="${name}" class="single-product-img" />
    <div class="single-product-info">
      <h3>${name}</h3>
      <h5>${company}</h5>
      <span class="single-product-price">${formatPrice(price)}</span>
      <div class="colors">
        ${colors
          .map(
            (color) =>
              `<span class="product-color" style="background: ${color}"></span>`
          )
          .join('')}
      </div>
      <p>${description}</p>
      <button class="btn add-to-cart-btn" data-id="${id}">add to cart</button>
    </div>`
}

const init = async () => {
  const id = new URLSearchParams(window.location.search).get('id')
  const [product] = await fetchProducts(`${singleProductUrl}?id=${id}`)
  if (!product) {
    container.innerHTML = `<h5 class="empty-message">there was an error...</h5>`
    setupCart()
    return
  }
  displayProduct(product)
  setupCart([product])
}

init()
