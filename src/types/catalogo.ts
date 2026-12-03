
import type { Product } from './product'

export type CatalogSort =
  | 'relevance'
  | 'price-asc'
  | 'price-desc'
  | 'name-asc'
  | 'name-desc'

export interface CatalogFilters {

  category?: string

  search?: string

  condition?: 'new' | 'used'

  inStock?: boolean

  promotional?: boolean

  storeId?: number

  sort?: CatalogSort

  page?: number

  limit?: number
}

export interface CatalogResponse {

  products: Product[]

  total: number

  page: number

  limit: number

  totalPages: number
}
