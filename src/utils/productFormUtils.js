export const initialProductFormData = {
  name: '',
  section: 'raquetas',
  category: '',
  price: '',
  stock: '',
  image: '',
  imageHover: '',
  description: '',
  biography: '',
  specs: '',
}

export function getInitialProductFormData(product) {
  if (!product) {
    return initialProductFormData
  }

  return {
    name: product.name || '',
    section: product.section || 'raquetas',
    category: product.category || '',
    price: product.price || '',
    stock: product.stock || '',
    image: product.image || '',
    imageHover: product.imageHover || '',
    description: product.description || '',
    biography: product.biography || '',
    specs: Object.entries(product.specs || {})
      .map(([key, value]) => `${key}: ${value}`)
      .join('\n'),
  }
}

function parseSpecs(specs) {
  return specs
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .reduce((parsedSpecs, line) => {
      const [key, ...valueParts] = line.split(':')

      if (!key || valueParts.length === 0) {
        return parsedSpecs
      }

      return {
        ...parsedSpecs,
        [key.trim()]: valueParts.join(':').trim(),
      }
    }, {})
}

export function buildProductPayload(formData) {
  return {
    name: formData.name.trim(),
    section: formData.section,
    category: formData.category.trim(),
    price: Number(formData.price),
    stock: Number(formData.stock),
    image: formData.image.trim(),
    imageHover: formData.imageHover.trim() || formData.image.trim(),
    description: formData.description.trim(),
    biography: formData.biography.trim(),
    specs: parseSpecs(formData.specs),
  }
}
