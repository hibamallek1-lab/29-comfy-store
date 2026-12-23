const fetchProducts = async (url) => {
  try {
    const response = await fetch(url)
    const data = await response.json()
    const products = Array.isArray(data) ? data : [data]
    return products.map((product) => {
      const { name, price, company, description, colors } = product.fields
      const image = product.fields.image[0].url
      return {
        id: product.id,
        name,
        price,
        image,
        company,
        description,
        colors,
      }
    })
  } catch (error) {
    console.log(error)
    return []
  }
}

export default fetchProducts
