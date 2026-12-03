
import type { Product } from '../types/product'


export const products: Product[] = [
  {
    id: 1,
    code: 'BZ0001',
    slug: 'controle-xbox-wireless-violeta',

    name: 'Controle Xbox Wireless Violeta',

    description:
      'Controle sem fio Microsoft Xbox Wireless Controller.',

    category: 'Controles',
    brand: 'Microsoft',

    price: 290,

    stock: 1,

    condition: 'used',

    warranty: '6 meses de garantia',

    freeShipping: true,
    featured: true,
    active: true,
  },

  {
    id: 2,
    code: 'BZ0002',
    slug: 'teclado-gamer-ox-moon',

    name: 'Teclado Gamer Mecânico OX Moon TKL 60% Branco',

    description:
      'Teclado mecânico USB com tecnologia Anti Ghosting.',

    category: 'Teclados',
    brand: 'OX',

    price: 149.90,

    stock: 3,

    condition: 'new',

    freeShipping: true,
    featured: true,
    active: true,
  },

  {
    id: 3,
    code: 'BZ0003',
    slug: 'kit-gamer-ox-loot',

    name: 'Kit Gamer OX Loot Preto',

    description:
      'Kit com headset, teclado, mouse 1200 DPI e mousepad.',

    category: 'Kits Gamer',
    brand: 'OX',

    price: 189.90,

    stock: 2,

    condition: 'new',

    freeShipping: true,
    featured: true,
    active: true,
  },

  {
    id: 4,
    code: 'BZ0004',
    slug: 'kit-gamer-gt-branco',

    name: 'Kit Gamer GT Branco',

    description:
      'Kit gamer com headset, teclado, mouse e mousepad.',

    category: 'Kits Gamer',
    brand: 'GT',

    price: 189.90,

    stock: 2,

    condition: 'new',

    freeShipping: true,
    featured: true,
    active: true,
  },

  {
    id: 5,
    code: 'BZ0005',
    slug: 'mouse-gamer',

    name: 'Mouse Gamer USB',

    description:
      'Mouse gamer para computadores e notebooks.',

    category: 'Mouses',
    brand: 'Genérico',

    price: 30,

    stock: 0,

    condition: 'new',

    freeShipping: true,
    featured: true,
    active: true,
  },
]
