
import { useState } from 'react'

import {
  Link,
  useParams,
  useSearchParams
} from 'react-router-dom'

import {
  SlidersHorizontal,
  PackageOpen,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  X
} from 'lucide-react'

import Skeleton from 'react-loading-skeleton'

import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'

import ProductCard from '../../components/ProductCard/ProductCard'

import { categories } from '../../data/categories'

import { useProducts } from '../../hooks/useProducts'

import {

  ROUTES,

  categoryRoute

} from '../../config/routes'

import type {
  CatalogSort
} from '../../types/catalogo'

import './Catalogo.css'


interface CatalogProps {

  mode?: 'all' | 'offers' | 'search'
}


const sortOptions: {
  value: CatalogSort
  label: string
}[] = [

  {
    value: 'relevance',
    label: 'Relevância'
  },

  {
    value: 'price-asc',
    label: 'Menor preço'
  },

  {
    value: 'price-desc',
    label: 'Maior preço'
  },

  {
    value: 'name-asc',
    label: 'Nome: A - Z'
  },

  {
    value: 'name-desc',
    label: 'Nome: Z - A'
  },

]


export default function Catalog({

  mode = 'all'

}: CatalogProps) {

  const { slug } = useParams()

  const [searchParams, setSearchParams] =
    useSearchParams()

  const [mobileFilters, setMobileFilters] =
    useState(false)


  /* CATEGORIA ATUAL */

  const selectedCategory = categories.find(
    (category) =>
      category.active &&
      category.slug === slug
  )


  /* PESQUISA */

  const search = mode === 'search'
    ? searchParams.get('q') || ''
    : ''


  /* ORDENAÇÃO */

  const sortValue = searchParams.get('sort')

  const sort = sortOptions.find(
    (option) => option.value === sortValue
  )?.value || 'relevance'


  /* PÁGINA ATUAL */

  const page = Math.max(

    1,

    Math.trunc(
      Number(searchParams.get('page'))
    ) || 1

  )


  /* CONSULTA DOS PRODUTOS */

  const {

    data,

    isLoading,

    isError,

    refetch

  } = useProducts({

    category: slug,

    search,

    promotional: mode === 'offers',

    sort,

    page,

    limit: 12,

  })


  /* CATEGORIAS DISPONÍVEIS */

  const activeCategories = categories

    .filter(
      (category) =>
        category.active &&
        category.slug !== 'todos'
    )

    .sort(
      (a, b) =>
        a.position - b.position
    )


  /* TÍTULO */

  const title = mode === 'offers'

    ? 'Ofertas da BAZUH'

    : mode === 'search'

      ? `Resultados para "${search}"`

      : selectedCategory?.name ||

        'Todos os produtos'


  /* ALTERAR ORDENAÇÃO */

  function handleSort(value: CatalogSort) {

    setSearchParams((previous) => {

      const params =
        new URLSearchParams(previous)

      params.set('sort', value)

      params.delete('page')

      return params
    })
  }


  /* ALTERAR PÁGINA */

  function changePage(value: number) {

    setSearchParams((previous) => {

      const params =
        new URLSearchParams(previous)

      params.set(
        'page',
        String(value)
      )

      return params
    })

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }


  /* RENDERIZAÇÃO */

  return (

    <section className="bazuh-catalog">

      <div className="container">

        <Breadcrumb

          items={

            slug

              ? [

                  {
                    label: 'Produtos',
                    to: ROUTES.PRODUCTS
                  },

                  {
                    label:
                      selectedCategory?.name ||
                      'Categoria'
                  }

                ]

              : [{ label: title }]

          }

        />


        {/* CABEÇALHO */}

        <div className="catalog-heading">

          <h1>{title}</h1>

          <p>

            Encontre tecnologia e acessórios
            para o seu dia a dia.

          </p>

        </div>


        <div className="catalog-layout">


          {/* MENU LATERAL */}

          <aside

            className={

              `catalog-sidebar ${
                mobileFilters
                  ? 'catalog-sidebar-open'
                  : ''
              }`

            }

          >

            <div className="catalog-sidebar-header">

              <SlidersHorizontal size={19} />

              <h2>Categorias</h2>

              <button

                type="button"

                className="catalog-close-filters"

                onClick={() =>
                  setMobileFilters(false)
                }

                aria-label="Fechar categorias"

              >

                <X size={20} />

              </button>

            </div>


            <nav

              className="catalog-category-list"

              aria-label="Categorias do catálogo"

            >

              <Link

                to={ROUTES.PRODUCTS}

                className={

                  !slug && mode === 'all'

                    ? 'catalog-category-active'

                    : ''

                }

                onClick={() =>
                  setMobileFilters(false)
                }

              >

                Todos os produtos

              </Link>


              {activeCategories.map((category) => (

                <Link

                  key={category.id}

                  to={categoryRoute(
                    category.slug
                  )}

                  className={

                    slug === category.slug

                      ? 'catalog-category-active'

                      : ''

                  }

                  onClick={() =>
                    setMobileFilters(false)
                  }

                >

                  {category.name}

                </Link>

              ))}

            </nav>


            <div className="catalog-sidebar-note">

              <strong>Mais opções em breve</strong>

              <p>

                Filtros por marca, condição,
                preço e disponibilidade.

              </p>

            </div>

          </aside>


          {/* CONTEÚDO DO CATÁLOGO */}

          <div className="catalog-content">


            {/* BARRA DE CONTROLE */}

            <div className="catalog-toolbar">

              <button

                type="button"

                className="catalog-mobile-filter"

                onClick={() =>
                  setMobileFilters(
                    !mobileFilters
                  )
                }

                aria-expanded={mobileFilters}

              >

                <SlidersHorizontal size={17} />

                Categorias

              </button>


              <span className="catalog-result-count">

                {isLoading

                  ? 'Carregando produtos...'

                  : `${data?.total || 0} produtos encontrados`

                }

              </span>


              <div className="catalog-sort">

                <label htmlFor="catalog-sort">

                  Ordenar por:

                </label>

                <select

                  id="catalog-sort"

                  value={sort}

                  onChange={(event) =>

                    handleSort(

                      event.target.value as
                        CatalogSort

                    )

                  }

                >

                  {sortOptions.map((option) => (

                    <option

                      key={option.value}

                      value={option.value}

                    >

                      {option.label}

                    </option>

                  ))}

                </select>

              </div>

            </div>


            {/* CARREGAMENTO */}

            {isLoading ? (

              <div

                className="catalog-products-grid"

                aria-busy="true"

              >

                {Array.from(

                  { length: 8 },

                  (_, index) => (

                    <div

                      className="catalog-skeleton"

                      key={index}

                    >

                      <Skeleton height={160} />

                      <Skeleton width="50%" />

                      <Skeleton count={2} />

                      <Skeleton

                        width="70%"

                        height={26}

                      />

                      <Skeleton height={35} />

                    </div>

                  )

                )}

              </div>

            ) : isError ? (


              /* ERRO */

              <div className="catalog-empty">

                <AlertCircle size={45} />

                <h2>

                  Não foi possível carregar
                  os produtos

                </h2>

                <p>

                  Tente novamente.

                </p>

                <button

                  type="button"

                  className="catalog-primary-button"

                  onClick={() => refetch()}

                >

                  Tentar novamente

                </button>

              </div>

            ) : !data?.products.length ? (


              /* CATÁLOGO VAZIO */

              <div className="catalog-empty">

                <PackageOpen

                  size={52}

                  strokeWidth={1.4}

                />

                <h2>

                  Nenhum produto encontrado

                </h2>

                <p>

                  Em breve teremos novos
                  produtos disponíveis.

                </p>

                <Link

                  to={ROUTES.PRODUCTS}

                  className="catalog-primary-button"

                >

                  Ver todos os produtos

                </Link>

              </div>

            ) : (


              /* GRADE DE PRODUTOS */

              <div className="catalog-products-grid">

                {data.products.map((product) => (

                  <ProductCard

                    key={product.id}

                    product={product}

                  />

                ))}

              </div>

            )}


            {/* PAGINAÇÃO */}

            {data && data.totalPages > 1 && (

              <nav

                className="catalog-pagination"

                aria-label="Paginação de produtos"

              >

                <button

                  type="button"

                  disabled={data.page <= 1}

                  onClick={() =>
                    changePage(data.page - 1)
                  }

                  aria-label="Página anterior"

                >

                  <ChevronLeft size={20} />

                </button>


                <span>

                  Página {data.page} de
                  {' '}{data.totalPages}

                </span>


                <button

                  type="button"

                  disabled={

                    data.page >= data.totalPages

                  }

                  onClick={() =>
                    changePage(data.page + 1)
                  }

                  aria-label="Próxima página"

                >

                  <ChevronRight size={20} />

                </button>

              </nav>

            )}

          </div>

        </div>

      </div>

    </section>

  )
}
