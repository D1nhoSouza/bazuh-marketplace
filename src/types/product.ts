
export type ProductCondition = 'new' | 'used'

export interface Product {
  id: number

  code: string
  slug: string

  name: string
  description: string

  category: string
  brand: string

  image?: string
  images?: string[]

  price: number
  promotionalPrice?: number

  stock: number

  condition: ProductCondition

  warranty?: string

  freeShipping: boolean
  featured: boolean
  active: boolean
}

