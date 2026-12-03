
import { useState } from 'react'

import { Swiper, SwiperSlide } from 'swiper/react'

import { A11y } from 'swiper/modules'

import type { Swiper as SwiperInstance } from 'swiper'

import {
  Gamepad2,
  Keyboard,
  Mouse,
  Headphones,
  Plug,
  Cable,
  BatteryCharging,
  Router,
  HardDrive,
  Laptop,
  Monitor,
  LayoutGrid,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

import type { LucideIcon } from 'lucide-react'

import type { Category } from '../../types/category'

import { categories } from '../../data/categories'

import 'swiper/css'

import './Categories.css'

import { useNavigate } from 'react-router-dom'

import {
  ROUTES,
  categoryRoute
} from '../../config/routes'

/* ÍCONES DAS CATEGORIAS */

const categoryIcons: Record<string, LucideIcon> = {
  gamepad: Gamepad2,
  keyboard: Keyboard,
  mouse: Mouse,
  headphones: Headphones,
  plug: Plug,
  cable: Cable,
  battery: BatteryCharging,
  router: Router,
  storage: HardDrive,
  laptop: Laptop,
  monitor: Monitor,
  grid: LayoutGrid,
}

export default function Categories() {

  const navigate = useNavigate()

  const [swiper, setSwiper] =
    useState<SwiperInstance | null>(null)

  const [isBeginning, setIsBeginning] =
    useState(true)

  const [isEnd, setIsEnd] =
    useState(false)

  const [isLocked, setIsLocked] =
    useState(true)

  /* CATEGORIAS ATIVAS */

  const activeCategories = categories

    .filter((category) => category.active)

    .sort((a, b) => a.position - b.position)

  /* NAVEGAÇÃO DO CARROSSEL */

  function updateNavigation(
    instance: SwiperInstance
  ) {

    setIsBeginning(instance.isBeginning)

    setIsEnd(instance.isEnd)

    setIsLocked(instance.isLocked)
  }

  /* SELECIONAR CATEGORIA */


  function handleCategory(category: Category) {

    if (category.slug === 'todos') {

      navigate(ROUTES.PRODUCTS)

      return
    }

    navigate(
      categoryRoute(category.slug)
    )
  }


  function handleViewAll() {

    navigate(ROUTES.PRODUCTS)

  }

  if (activeCategories.length === 0) {
    return null
  }

  return (

    <section
      className="bazuh-categories"
      aria-label="Categorias de produtos"
    >

      <div className="container">

        {/* CABEÇALHO */}

        <div className="categories-header">

          <div className="categories-heading">

            <h2 className="categories-title">

              Compre por categoria

            </h2>

            <p className="categories-subtitle">

              Encontre exatamente o que você procura

            </p>

          </div>

          <div className="categories-actions">

            <button
              type="button"
              className="categories-view-all"
              onClick={handleViewAll}
            >

              Ver todas

              <ChevronRight size={16} />

            </button>

            {!isLocked && (

              <div className="categories-navigation">

                <button
                  type="button"
                  className="categories-arrow"
                  disabled={isBeginning}
                  onClick={() => swiper?.slidePrev()}
                  aria-label="Categorias anteriores"
                >

                  <ChevronLeft size={22} />

                </button>

                <button
                  type="button"
                  className="categories-arrow"
                  disabled={isEnd}
                  onClick={() => swiper?.slideNext()}
                  aria-label="Próximas categorias"
                >

                  <ChevronRight size={22} />

                </button>

              </div>

            )}

          </div>

        </div>

        {/* CARROSSEL DE CATEGORIAS */}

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

          slidesPerView={3}

          slidesPerGroup={1}

          spaceBetween={10}

          speed={400}

          watchOverflow

          grabCursor

          breakpoints={{

            320: {
              slidesPerView: 3,
              spaceBetween: 8,
            },

            600: {
              slidesPerView: 4,
              spaceBetween: 12,
            },

            901: {
              slidesPerView: 6,
              spaceBetween: 14,
            },

            1200: {
              slidesPerView: 8,
              spaceBetween: 14,
            },

          }}

          className="categories-swiper"

        >

          {activeCategories.map((category) => {

            const Icon =
              categoryIcons[category.icon]
              || LayoutGrid

            return (

              <SwiperSlide key={category.id}>

                <button
                  type="button"
                  className="category-card"
                  onClick={() =>
                    handleCategory(category)
                  }
                >

                  <div className="category-icon">

                    {category.image ? (

                      <img
                        src={category.image}
                        alt=""
                        loading="lazy"
                      />

                    ) : (

                      <Icon
                        size={36}
                        strokeWidth={1.6}
                      />

                    )}

                  </div>

                  <span className="category-name">

                    {category.name}

                  </span>

                </button>

              </SwiperSlide>

            )
          })}

        </Swiper>

      </div>

    </section>

  )
}
