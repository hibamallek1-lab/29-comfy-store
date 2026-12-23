export const allProductsUrl =
  'https://www.course-api.com/javascript-store-products'
export const singleProductUrl =
  'https://www.course-api.com/javascript-store-single-product'

export const getElement = (selection) => {
  const element = document.querySelector(selection)
  if (element) return element
  throw new Error(
    `Please check "${selection}" selector, no such element exists`
  )
}

export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price / 100)
}

export const getStorageItem = (item) => {
  let storageItem = localStorage.getItem(item)
  if (!storageItem) {
    storageItem = []
  } else {
    storageItem = JSON.parse(storageItem)
  }
  return storageItem
}

export const setStorageItem = (name, item) => {
  localStorage.setItem(name, JSON.stringify(item))
}
