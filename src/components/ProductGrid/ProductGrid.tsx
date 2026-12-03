
import { useState } from 'react'

import { Swiper, SwiperSlide } from 'swiper/react'

import { A11y } from 'swiper/modules'

import type { Swiper as SwiperInstance } from 'swiper'

import Skeleton from 'react-loading-skeleton'

import {
  ChevronLeft,
  ChevronRight,
  PackageOpen
} from 'lucide-react'

import ProductCard from '../ProductCard/ProductCard'

import type { Product } from '../../types/product'

import { showInfo } from '../../utils/alerts'

import 'swiper/css'

import './ProductGrid.css'

interface ProductGridProps {

  title: string

  subtitle?: string

  products: Product[]

  loading?: boolean

  showViewAll?: boolean

  onViewAll?: () => void
}

export default function ProductGrid({

  title,

  subtitle,

  products,

  loading = false,

  showViewAll = true,

  onViewAll

}: ProductGridProps) {

  const [swiper, setSwiper] =
    useState<SwiperInstance | null>(null)

  const [isBeginning, setIsBeginning] =
    useState(true)

  const [isEnd, setIsEnd] =
    useState(false)

  const [isLocked, setIsLocked] =
    useState(true)

  /* PRODUTOS ATIVOS */

  const activeProducts = products.filter(
    (product) => product.active
  )

  /* ATUALIZAR NAVEGAÇÃO */

  function updateNavigation(
    instance: SwiperInstance
  ) {

    setIsBeginning(instance.isBeginning)

    setIsEnd(instance.isEnd)

    setIsLocked(instance.isLocked)
  }

  /* VISUALIZAR TODOS */

  function handleViewAll() {

    if (onViewAll) {

      onViewAll()

      return
    }

    showInfo(
      title,
      'A página de produtos estará disponível em breve.'
    )
  }

  return (

    <section
      className="bazuh-product-grid"
      aria-label={title}
    >

      <div className="container">

        {/* CABEÇALHO DA VITRINE */}

        <div className="product-grid-header">

          <div className="product-grid-heading">

            <h2 className="product-grid-title">
              {title}
            </h2>

            {subtitle && (

              <p className="product-grid-subtitle">
                {subtitle}
              </p>

            )}

          </div>

          <div className="product-grid-actions">

            {showViewAll && (

              <button
                type="button"
                className="product-grid-view-all"
                onClick={handleViewAll}
              >

                Ver todos

                <ChevronRight size={16} />

              </button>

            )}

            {/* SETAS DE NAVEGAÇÃO */}

            {!loading &&
              activeProducts.length > 0 &&
              !isLocked && (

              <div className="product-grid-navigation">

                <button
                  type="button"
                  className="product-grid-arrow"
                  disabled={isBeginning}
                  onClick={() => swiper?.slidePrev()}
                  aria-label="Produtos anteriores"
                >

                  <ChevronLeft size={22} />

                </button>

                <button
                  type="button"
                  className="product-grid-arrow"
                  disabled={isEnd}
                  onClick={() => swiper?.slideNext()}
                  aria-label="Próximos produtos"
                >

                  <ChevronRight size={22} />

                </button>

              </div>

            )}

          </div>

        </div>

        {/* CARREGAMENTO */}

        {loading ? (

          <div
            className="product-grid-skeleton"
            aria-busy="true"
          >

            {Array.from(
              { length: 5 },
              (_, index) => (

                <div
                  className="product-skeleton-card"
                  key={index}
                >

                  <Skeleton height={170} />

                  <Skeleton
                    width="40%"
                    height={12}
                  />

                  <Skeleton count={2} />

                  <Skeleton
                    width="65%"
                    height={28}
                  />

                  <Skeleton height={14} />

                  <Skeleton height={38} />

                </div>

              )
            )}

          </div>

        ) : activeProducts.length === 0 ? (

          /* VITRINE VAZIA */

          <div className="product-grid-empty">

            <PackageOpen
              size={46}
              strokeWidth={1.4}
            />

            <h3>Nenhum produto encontrado</h3>

            <p>
              Em breve teremos novidades nesta seção.
            </p>

          </div>

        ) : (

          /* CARROSSEL DE PRODUTOS */

          <Swiper

            modules={[A11y]}

            onSwiper={(instance) => {

              setSwiper(instance)

              updateNavigation(instance)

            }}

            onSlideChange={updateNavigation}

            onResize={updateNavigation}

            onBreakpoint={updateNavigation}

            onLock={updateNavigation}

            onUnlock={updateNavigation}

            onUpdate={updateNavigation}

            watchOverflow

            grabCursor

            speed={450}

            slidesPerView={2}

            slidesPerGroup={1}

            spaceBetween={10}

            breakpoints={{

              320: {
                slidesPerView: 2,
                spaceBetween: 8,
              },

              600: {
                slidesPerView: 3,
                spaceBetween: 12,
              },

              901: {
                slidesPerView: 4,
                spaceBetween: 14,
              },

              1200: {
                slidesPerView: 5,
                spaceBetween: 14,
              },

            }}

            a11y={{
              enabled: true,
              slideLabelMessage:
                'Produto {{index}} de {{slidesLength}}',
            }}

            className="product-grid-swiper"

          >

            {activeProducts.map((product) => (

              <SwiperSlide key={product.id}>

                <ProductCard product={product} />

              </SwiperSlide>

            ))}

          </Swiper>

        )}

      </div>

    </section>

  )
}
