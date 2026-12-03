
import HeroBanner from '../../components/HeroBanner/HeroBanner'

import Benefits from '../../components/Benefits/Benefits'

import Categories from '../../components/Categories/Categories'

import ProductGrid from '../../components/ProductGrid/ProductGrid'

import DeliveryBanner from '../../components/DeliveryBanner/DeliveryBanner'

import { products } from '../../data/products'

export default function Home() {

  /* DESTAQUES */

  const featuredProducts = products.filter(
    (product) =>
      product.active &&
      product.featured
  )

  /* CATEGORIAS GAMER */

  const gamerCategories = [
    'Controles',
    'Mouses',
    'Teclados',
    'Kits Gamer',
    'Fones e headsets'
  ]

  const gamerProducts = products.filter(
    (product) =>
      product.active &&
      product.stock > 0 &&
      gamerCategories.includes(product.category)
  )

  return (

    <>

      <HeroBanner />

      <Benefits />

      {/* CATEGORIAS */}

      <Categories />

      {/* DESTAQUES */}

      <ProductGrid

        title="Destaques da BAZUH"

        products={featuredProducts}

      />

      {/* BANNER DE ENTREGA */}

      <DeliveryBanner />

      {/* VITRINE GAMER */}

      <ProductGrid

        title="Mundo Gamer"

        subtitle="Encontre os acessórios para seu setup"

        products={gamerProducts}

      />

    </>

  )
}
