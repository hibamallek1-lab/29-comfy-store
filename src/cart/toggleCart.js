import { getElement } from './utils.js'

const cartOverlay = getElement('.cart-overlay')
const cartSidebar = getElement('.cart')
const cartClose = getElement('.cart-close')
const cartOpenBtn = getElement('.cart-btn')

const openCart = () => {
  cartSidebar.classList.add('show-cart')
  cartOverlay.classList.add('show-overlay')
}

const closeCart = () => {
  cartSidebar.classList.remove('show-cart')
  cartOverlay.classList.remove('show-overlay')
}

cartOpenBtn.addEventListener('click', openCart)
cartClose.addEventListener('click', closeCart)
cartOverlay.addEventListener('click', closeCart)

export { openCart, closeCart }
