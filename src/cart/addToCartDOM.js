import { formatPrice, getElement } from '../utils.js'

const addToCartDOM = ({ id, name, price, image, amount }) => {
  const cartItems = getElement('.cart-items')
  const article = document.createElement('article')
  article.classList.add('cart-item')
  article.setAttribute('data-id', id)
  article.innerHTML = `<img src="${image}" alt="${name}" class="cart-item-img" />
    <div>
      <h4 class="cart-item-name">${name}</h4>
      <p class="cart-item-price">${formatPrice(price)}</p>
      <button class="cart-item-amount-increase" aria-label="increase amount">
        <i class="fas fa-plus"></i>
      </button>
      <span class="cart-item-amount">${amount}</span>
      <button class="cart-item-amount-decrease" aria-label="decrease amount">
        <i class="fas fa-minus"></i>
      </button>
    </div>
    <button class="cart-item-remove" aria-label="remove item">
      <i class="fas fa-trash"></i>
    </button>`
  cartItems.appendChild(article)
}

export default addToCartDOM
