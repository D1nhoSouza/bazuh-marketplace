
export const ROUTES = {
  HOME: '/',

  PRODUCTS: '/produtos',

  PRODUCT: '/produto/:slug',

  CATEGORY: '/categoria/:slug',

  SEARCH: '/busca',

  OFFERS: '/ofertas',

  NEW_PRODUCTS: '/novidades',

  BEST_SELLERS: '/mais-vendidos',

  CART: '/carrinho',

  FAVORITES: '/favoritos',

  LOGIN: '/login',

  REGISTER: '/cadastro',

  ACCOUNT: '/minha-conta',

  ADDRESSES: '/enderecos',

  ORDERS: '/pedidos',

  CHECKOUT: '/checkout',

  CONTACT: '/contato',

  STORE: '/loja/:slug',

  ABOUT: '/sobre',

  PRIVACY: '/privacidade',

  TERMS: '/termos',

  WARRANTY: '/garantia',

  DELIVERY: '/entrega',

  PAYMENTS: '/pagamentos',

  FAQ: '/perguntas-frequentes',

  NOT_FOUND: '*',

} as const


/* GERADORES DE ROTAS DINÂMICAS */

export function productRoute(slug: string) {

  return `/produto/${encodeURIComponent(slug)}`
}


export function categoryRoute(slug: string) {

  return `/categoria/${encodeURIComponent(slug)}`
}


export function storeRoute(slug: string) {

  return `/loja/${encodeURIComponent(slug)}`
}


export function searchRoute(query: string) {

  const params = new URLSearchParams({
    q: query.trim(),
  })

  return `/busca?${params.toString()}`
}
