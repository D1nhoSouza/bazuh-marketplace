
import { useState } from 'react'

import {
  Heart,
  ShoppingCart,
  Truck,
  ShieldCheck,
  ImageOff,
  PackageX
} from 'lucide-react'

import type { Product } from '../../types/product'

import { formatCurrency } from '../../utils/currency'

import { showInfo } from '../../utils/alerts'

import {
  notifySuccess,
  notifyInfo
} from '../../utils/notifications'

import './ProductCard.css'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({
  product
}: ProductCardProps) {

  const [favorite, setFavorite] = useState(false)

  const [imageError, setImageError] = useState(false)

  /* VERIFICAR ESTOQUE */

  const available = product.stock > 0

  /* VERIFICAR PROMOÇÃO */

  const promotionalPrice = product.promotionalPrice

  const hasPromotion =
    promotionalPrice !== undefined &&
    promotionalPrice > 0 &&
    promotionalPrice < product.price

  const finalPrice = hasPromotion
    ? promotionalPrice
    : product.price

  const discount = hasPromotion
    ? Math.round(
        ((product.price - finalPrice) /
          product.price) * 100
      )
    : 0

  /* FAVORITOS */

  function handleFavorite() {

    setFavorite(!favorite)

    if (!favorite) {

      notifySuccess(
        'Produto favoritado nesta sessão'
      )

    } else {

      notifyInfo(
        'Produto removido dos favoritos'
      )

    }
  }

  /* CARRINHO */

  function handleAddToCart() {

    if (!available) return

    showInfo(
      'Carrinho de compras',
      'O sistema de carrinho será integrado em breve.'
    )
  }

  /* DETALHES DO PRODUTO */

  function handleProductDetails() {

    showInfo(
      product.name,
      product.description
    )
  }

  /* PRODUTO INATIVO */

  if (!product.active) {
    return null
  }

  return (

 <article
  className={`product-card ${
    !available ? 'product-unavailable' : ''
  }`}
>

      {/* ETIQUETAS SUPERIORES */}

      <div className="product-badges">

        <span
          className={
            `product-condition ${
              product.condition === 'used'
                ? 'condition-used'
                : 'condition-new'
            }`
          }
        >

          {product.condition === 'used'
            ? 'Seminovo'
            : 'Novo'}

        </span>

        {hasPromotion && available && (

          <span className="product-discount">
            {discount}% OFF
          </span>

        )}

      </div>

      {/* FAVORITOS */}

      <button
        type="button"
        className={
          `product-favorite ${
            favorite ? 'favorite-active' : ''
          }`
        }
        aria-label={
          favorite
            ? 'Remover dos favoritos'
            : 'Adicionar aos favoritos'
        }
        aria-pressed={favorite}
        onClick={handleFavorite}
      >

        <Heart
          size={21}
          strokeWidth={1.8}
          fill={favorite ? 'currentColor' : 'none'}
        />

      </button>

      {/* IMAGEM DO PRODUTO */}

      <button
        type="button"
        className="product-image-button"
        onClick={handleProductDetails}
        aria-label={`Ver detalhes de ${product.name}`}
      >

        {product.image && !imageError ? (

          <img
            src={product.image}
            alt={product.name}
            className="product-image"
            loading="lazy"
            onError={() => setImageError(true)}
          />

        ) : (

          <div className="product-image-placeholder">

            <ImageOff
              size={42}
              strokeWidth={1.3}
            />

            <span>Imagem indisponível</span>

          </div>

        )}

        {!available && (

          <span className="product-stock-overlay">
            Sem estoque
          </span>

        )}

      </button>

      {/* INFORMAÇÕES */}

      <div className="product-content">

        <span className="product-category">
          {product.category}
        </span>

        <button
          type="button"
          className="product-name"
          onClick={handleProductDetails}
        >
          {product.name}
        </button>

        {/* PREÇOS */}

        <div className="product-prices">

          <div className="product-old-price">

            {hasPromotion && (
              <span>
                {formatCurrency(product.price)}
              </span>
            )}

          </div>

          <strong className="product-price">

            {formatCurrency(finalPrice)}

          </strong>

        </div>

        {/* ENTREGA E GARANTIA */}

        <div className="product-information">

          {product.freeShipping && available && (

            <span className="product-shipping">

              <Truck size={16} />

              Entrega grátis

            </span>

          )}

          {product.warranty && (

            <span className="product-warranty">

              <ShieldCheck size={15} />

              {product.warranty}

            </span>

          )}

        </div>

        {/* BOTÃO DE COMPRA */}

        <button
          type="button"
          className="product-cart-button"
          disabled={!available}
          onClick={handleAddToCart}
        >

          {available ? (

            <>
              <ShoppingCart size={18} />

              Adicionar ao carrinho
            </>

          ) : (

            <>
              <PackageX size={18} />

              Indisponível
            </>

          )}

        </button>

      </div>

    </article>

  )
}
