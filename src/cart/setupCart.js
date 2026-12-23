import addToCartDOM from './addToCartDOM.js'
import { closeCart, openCart } from './toggleCart.js'
import {
  formatPrice,
  getElement,
  getStorageItem,
  setStorageItem,
} from '../utils.js'

const cartItems = getElement('.cart-items')
const cartTotal = getElement('.cart-total')
const cartCount = getElement('.cart-item-count')
const checkoutBtn = getElement('.cart-checkout')

let cart = getStorageItem('cart')
let store = []

const saveCart = () => {
  setStorageItem('cart', cart)
}

const updateTotals = () => {
  const total = cart.reduce((sum, item) => sum + item.price * item.amount, 0)
  const count = cart.reduce((sum, item) => sum + item.amount, 0)
  cartTotal.textContent = formatPrice(total).replace('$', '')
  cartCount.textContent = count
}

const renderCart = () => {
  cartItems.innerHTML = ''
  cart.forEach((item) => addToCartDOM(item))
  updateTotals()
}

const findItem = (id) => cart.find((item) => String(item.id) === String(id))

const getArticle = (id) => cartItems.querySelector(`[data-id="${id}"]`)

const removeFromCart = (id) => {
  cart = cart.filter((item) => String(item.id) !== String(id))
  const article = getArticle(id)
  if (article) article.remove()
  saveCart()
  updateTotals()
}

const increaseAmount = (id) => {
  const item = findItem(id)
  if (!item) return
  item.amount++
  const article = getArticle(id)
  if (article) {
    article.querySelector('.cart-item-amount').textContent = item.amount
  }
  saveCart()
  updateTotals()
}

const decreaseAmount = (id) => {
  const item = findItem(id)
  if (!item) return
  item.amount--
  if (item.amount < 1) {
    removeFromCart(id)
    return
  }
  const article = getArticle(id)
  if (article) {
    article.querySelector('.cart-item-amount').textContent = item.amount
  }
  saveCart()
  updateTotals()
}

const addToCart = (id) => {
  const product = store.find((item) => String(item.id) === String(id))
  if (!product) return
  const item = findItem(id)
  if (!item) {
    const newItem = { ...product, amount: 1 }
    cart = [...cart, newItem]
    addToCartDOM(newItem)
    saveCart()
    updateTotals()
  } else {
    increaseAmount(id)
  }
  openCart()
}

const setupCart = (products = []) => {
  store = products
  cart = getStorageItem('cart')
  renderCart()
}

cartItems.addEventListener('click', (e) => {
  const btn = e.target.closest('button')
  const article = e.target.closest('.cart-item')
  if (!btn || !article) return
  const id = article.dataset.id
  if (btn.classList.contains('cart-item-amount-increase')) increaseAmount(id)
  if (btn.classList.contains('cart-item-amount-decrease')) decreaseAmount(id)
  if (btn.classList.contains('cart-item-remove')) removeFromCart(id)
})

document.addEventListener('click', (e) => {
  const btn = e.target.closest('.add-to-cart-btn')
  if (!btn) return
  e.preventDefault()
  addToCart(btn.dataset.id)
})

checkoutBtn.addEventListener('click', () => {
  cart = []
  renderCart()
  saveCart()
  closeCart()
})

export { setupCart, addToCart }
export default setupCart
