
import { useQuery } from '@tanstack/react-query'

import {

  getProducts,

  getProductBySlug

} from '../services/productService'

import type {
  CatalogFilters
} from '../types/catalogo'


/* CONSULTAR LISTA DE PRODUTOS */

export function useProducts(

  filters: CatalogFilters = {}

) {

  return useQuery({

    queryKey: [
      'products',
      filters
    ],

    queryFn: () =>
      getProducts(filters),

    staleTime: 1000 * 60,

  })
}


/* CONSULTAR PRODUTO INDIVIDUAL */

export function useProduct(

  slug: string

) {

  return useQuery({

    queryKey: [
      'product',
      slug
    ],

    queryFn: () =>
      getProductBySlug(slug),

    enabled: Boolean(slug),

    staleTime: 1000 * 60,

  })
}
