import { formatPrice } from './utils.js'

const displayProducts = (products, container) => {
  if (!container) return
  if (products.length < 1) {
    container.innerHTML = `<h5 class="empty-message">Sorry, no products matched your search</h5>`
    return
  }
  container.innerHTML = products
    .map((product) => {
      const { id, name, price, image } = product
      return `<article class="product-card">
        <a href="product.html?id=${id}" class="product-link">
          <img src="${image}" alt="${name}" class="product-img" />
          <h5>${name}</h5>
          <span class="product-price">${formatPrice(price)}</span>
        </a>
        <button class="btn add-to-cart-btn" data-id="${id}">add to cart</button>
      </article>`
    })
    .join('')
}

export default displayProducts
