
import {
  Routes,
  Route
} from 'react-router-dom'

import MainLayout from '../layouts/MainLayout/MainLayout'

import Home from '../pages/Home/Home'

import ComingSoon from '../pages/ComingSoon/ComingSoon'

import NotFound from '../pages/NotFound/NotFound'

import ScrollToTop from '../components/ScrollToTop/ScrollToTop'

import { ROUTES } from '../config/routes'

/* PÁGINAS EM DESENVOLVIMENTO */

const pendingRoutes = [

  {
    path: ROUTES.PRODUCTS,
    title: 'Todos os produtos',
  },

  {
    path: ROUTES.PRODUCT,
    title: 'Detalhes do produto',
  },

  {
    path: ROUTES.CATEGORY,
    title: 'Categoria de produtos',
  },

  {
    path: ROUTES.SEARCH,
    title: 'Resultados da pesquisa',
  },

  {
    path: ROUTES.OFFERS,
    title: 'Ofertas da BAZUH',
  },

  {
    path: ROUTES.NEW_PRODUCTS,
    title: 'Novidades',
  },

  {
    path: ROUTES.BEST_SELLERS,
    title: 'Mais vendidos',
  },

  {
    path: ROUTES.CART,
    title: 'Meu carrinho',
  },

  {
    path: ROUTES.FAVORITES,
    title: 'Meus favoritos',
  },

  {
    path: ROUTES.LOGIN,
    title: 'Entrar na minha conta',
  },

  {
    path: ROUTES.REGISTER,
    title: 'Criar conta',
  },

  {
    path: ROUTES.ACCOUNT,
    title: 'Minha conta',
  },

  {
    path: ROUTES.ADDRESSES,
    title: 'Meus endereços',
  },

  {
    path: ROUTES.ORDERS,
    title: 'Meus pedidos',
  },

  {
    path: ROUTES.CHECKOUT,
    title: 'Finalizar compra',
  },

  {
    path: ROUTES.CONTACT,
    title: 'Fale conosco',
  },

  {
    path: ROUTES.STORE,
    title: 'Loja BAZUH',
  },

  {
    path: ROUTES.ABOUT,
    title: 'Sobre a BAZUH',
  },

  {
    path: ROUTES.PRIVACY,
    title: 'Política de privacidade',
  },

  {
    path: ROUTES.TERMS,
    title: 'Termos de uso',
  },

  {
    path: ROUTES.WARRANTY,
    title: 'Trocas e garantias',
  },

  {
    path: ROUTES.DELIVERY,
    title: 'Política de entrega',
  },

  {
    path: ROUTES.PAYMENTS,
    title: 'Formas de pagamento',
  },

  {
    path: ROUTES.FAQ,
    title: 'Perguntas frequentes',
  },

]

export default function AppRoutes() {

  return (

    <>

      <ScrollToTop />

      <Routes>

        <Route element={<MainLayout />}>

          {/* HOME */}

          <Route
            path={ROUTES.HOME}
            element={<Home />}
          />

          {/* PÁGINAS PROVISÓRIAS */}

          {pendingRoutes.map((route) => (

            <Route

              key={route.path}

              path={route.path}

              element={

                <ComingSoon
                  title={route.title}
                />

              }

            />

          ))}

          {/* PÁGINA NÃO ENCONTRADA */}

          <Route

            path={ROUTES.NOT_FOUND}

            element={<NotFound />}

          />

        </Route>

      </Routes>

    </>

  )
}
