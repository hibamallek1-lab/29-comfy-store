import displayProducts from '../displayProducts.js'
import { getElement } from '../utils.js'

const companies = (store, container) => {
  const companiesDOM = getElement('.companies')
  const uniqueCompanies = [
    'all',
    ...new Set(store.map((product) => product.company)),
  ]

  companiesDOM.innerHTML = uniqueCompanies
    .map(
      (company) =>
        `<button class="company-btn${
          company === 'all' ? ' active' : ''
        }">${company}</button>`
    )
    .join('')

  companiesDOM.addEventListener('click', (e) => {
    const btn = e.target.closest('.company-btn')
    if (!btn) return
    const company = btn.textContent
    companiesDOM
      .querySelectorAll('.company-btn')
      .forEach((item) => item.classList.remove('active'))
    btn.classList.add('active')
    const filtered =
      company === 'all'
        ? store
        : store.filter((product) => product.company === company)
    displayProducts(filtered, container)
  })
}

export default companies
