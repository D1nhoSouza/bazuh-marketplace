
import { useState } from 'react'
import MobileMenu from '../MobileMenu/MobileMenu'

import {
  MapPin,
  Search,
  UserRound,
  Package,
  ShoppingCart,
  ChevronDown
} from 'lucide-react'

import logoBazuh from '../../assets/logos/logonovaleve.png'

import { showInfo } from '../../utils/alerts'

import './Header.css'

export default function Header() {

  const [search, setSearch] = useState('')

  function handleSearch(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    if (!search.trim()) return

    showInfo(
      'Pesquisar produtos',
      `Você pesquisou por: ${search}`
    )
  }

  function handleLocation() {
    showInfo(
      'Localização',
      'Em breve você poderá cadastrar seu endereço.'
    )
  }

  function handleAccount() {
    showInfo(
      'Minha conta',
      'A área do cliente estará disponível em breve.'
    )
  }

  function handleOrders() {
    showInfo(
      'Meus pedidos',
      'Aqui você poderá acompanhar suas compras.'
    )
  }

  function handleCart() {
    showInfo(
      'Meu carrinho',
      'Seu carrinho está vazio.'
    )
  }


  return (
    <header className="bazuh-header">

      <div className="container header-container">

    {/* MENU MOBILE */}

    <MobileMenu />

    {/* LOGO OFICIAL */}

        <a
          href="/"
          className="header-logo"
          aria-label="Página inicial BAZUH"
        >
          <img
            src={logoBazuh}
            alt="BAZUH"
            width={1080}
            height={1080}
          />
        </a>

        {/* LOCALIZAÇÃO DESKTOP */}

        <button
          type="button"
          className="header-location"
          onClick={handleLocation}
        >

          <MapPin size={27} strokeWidth={1.8} />

          <div className="location-text">

            <span>Entregas em</span>

            <strong>
              Belém
              <ChevronDown size={15} />
            </strong>

          </div>

        </button>

        {/* BARRA DE PESQUISA */}

        <form
          className="header-search"
          onSubmit={handleSearch}
          role="search"
        >

          <input
            type="search"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Busque seu produto na BAZUH"
            aria-label="Buscar produtos"
          />

          <button
            type="submit"
            className="header-search-button"
            aria-label="Pesquisar"
          >
            <Search size={23} strokeWidth={1.8} />
          </button>

        </form>

        {/* AÇÕES DO CLIENTE */}

        <div className="header-actions">

          <button
            type="button"
            className="header-action"
            onClick={handleAccount}
            aria-label="Minha conta"
          >

            <UserRound size={27} strokeWidth={1.8} />

            <span>Minha conta</span>

          </button>

          <span className="header-divider" />

          <button
            type="button"
            className="header-action header-login"
            onClick={handleAccount}
          >
            Entrar
          </button>

          <button
            type="button"
            className="header-action header-orders"
            onClick={handleOrders}
          >

            <Package size={26} strokeWidth={1.8} />

            <span>Meus pedidos</span>

          </button>

          <span className="header-divider" />

          {/* CARRINHO */}

          <button
            type="button"
            className="header-cart"
            onClick={handleCart}
            aria-label="Carrinho com 0 produtos"
          >

            <ShoppingCart
              size={30}
              strokeWidth={1.8}
            />

            <span className="cart-count">
              0
            </span>

          </button>

        </div>

      </div>

    </header>
  )
}
