
import { products } from '../data/products'

import { categories } from '../data/categories'

import { STORE_CONFIG } from '../config/store'

import type { Product } from '../types/product'

import type {
  CatalogFilters,
  CatalogResponse
} from '../types/catalogo'


/* NORMALIZAÇÃO DE TEXTOS */

function normalizeText(value: string): string {

  return value

    .normalize('NFD')

    .replace(/[\u0300-\u036f]/g, '')

    .toLowerCase()

    .trim()
}


/* PREÇO ATUAL */

export function getProductPrice(
  product: Product
): number {

  if (
    product.promotionalPrice !== undefined &&
    product.promotionalPrice > 0 &&
    product.promotionalPrice < product.price
  ) {

    return product.promotionalPrice
  }

  return product.price
}


/* CONSULTAR CATÁLOGO */

export async function getProducts(

  filters: CatalogFilters = {}

): Promise<CatalogResponse> {

  const {

    category,

    search,

    condition,

    inStock,

    promotional,

    storeId,

    sort = 'relevance',

    page = 1,

    limit = 12,

  } = filters


  /* PRODUTOS PUBLICADOS */

  let result = products.filter(
    (product) => product.active
  )


  /* LOJA */

  if (
    storeId !== undefined &&
    storeId !== STORE_CONFIG.officialStore.id
  ) {

    result = []
  }


  /* CATEGORIA */

  if (category && category !== 'todos') {

    const selectedCategory = categories.find(
      (item) => item.slug === category
    )

    const categoryName =
      selectedCategory?.name || category

    result = result.filter(
      (product) =>

        normalizeText(product.category) ===
        normalizeText(categoryName)
    )
  }


  /* PESQUISA */

  if (search?.trim()) {

    const query = normalizeText(search)

    result = result.filter((product) => {

      const searchableText = normalizeText(

        [
          product.name,

          product.description,

          product.brand,

          product.category,

          product.code,

        ].join(' ')

      )

      return searchableText.includes(query)
    })
  }


  /* CONDIÇÃO */

  if (condition) {

    result = result.filter(
      (product) =>
        product.condition === condition
    )
  }


  /* ESTOQUE */

  if (inStock) {

    result = result.filter(
      (product) => product.stock > 0
    )
  }


  /* PROMOÇÕES */

  if (promotional) {

    result = result.filter(
      (product) =>
        getProductPrice(product) < product.price
    )
  }


  /* ORDENAÇÃO */

  result = [...result]

  switch (sort) {

    case 'price-asc':

      result.sort(
        (a, b) =>
          getProductPrice(a) -
          getProductPrice(b)
      )

      break

    case 'price-desc':

      result.sort(
        (a, b) =>
          getProductPrice(b) -
          getProductPrice(a)
      )

      break

    case 'name-asc':

      result.sort(
        (a, b) =>
          a.name.localeCompare(b.name, 'pt-BR')
      )

      break

    case 'name-desc':

      result.sort(
        (a, b) =>
          b.name.localeCompare(a.name, 'pt-BR')
      )

      break

    default:

      result.sort(
        (a, b) =>
          Number(b.featured) -
          Number(a.featured)
      )
  }


  /* PAGINAÇÃO */

  const safeLimit = Math.min(
    100,
    Math.max(1, Math.trunc(limit) || 12)
  )

  const total = result.length

  const totalPages = Math.ceil(
    total / safeLimit
  )

  const safePage = Math.min(

    Math.max(1, totalPages),

    Math.max(1, Math.trunc(page) || 1)

  )

  const start = (safePage - 1) * safeLimit


  return {

    products: result.slice(
      start,
      start + safeLimit
    ),

    total,

    page: safePage,

    limit: safeLimit,

    totalPages,
  }
}


/* CONSULTAR PRODUTO INDIVIDUAL */

export async function getProductBySlug(

  slug: string

): Promise<Product | null> {

  return products.find(

    (product) =>

      product.active &&
      product.slug === slug

  ) || null
}
