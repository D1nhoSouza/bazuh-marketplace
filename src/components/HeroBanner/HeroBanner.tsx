
import { Swiper, SwiperSlide } from 'swiper/react'

import {
  Autoplay,
  Navigation,
  Pagination,
  A11y
} from 'swiper/modules'

import {
  ArrowRight,
  Gamepad2,
  Cable,
  Truck
} from 'lucide-react'

import { banners } from '../../data/banners'

import { showInfo } from '../../utils/alerts'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import './HeroBanner.css'

const bannerIcons = {
  1: Gamepad2,
  2: Cable,
  3: Truck,
}

export default function HeroBanner() {

  const activeBanners = banners
    .filter((banner) => banner.active)
    .sort((a, b) => a.position - b.position)

  function handleBannerClick(title: string) {

    showInfo(
      title,
      'Esta página estará disponível em breve.'
    )
  }

  if (activeBanners.length === 0) {
    return null
  }

  const hasMultipleBanners =
    activeBanners.length > 1

  return (

    <section
      className="bazuh-hero"
      aria-label="Campanhas promocionais"
    >

      <Swiper

        modules={[
          Autoplay,
          Navigation,
          Pagination,
          A11y
        ]}

        slidesPerView={1}

        speed={700}

        loop={hasMultipleBanners}

        navigation={hasMultipleBanners}

        pagination={
          hasMultipleBanners
            ? { clickable: true }
            : false
        }

        autoplay={
          hasMultipleBanners
            ? {
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }

        a11y={{
          prevSlideMessage: 'Banner anterior',
          nextSlideMessage: 'Próximo banner',
          paginationBulletMessage:
            'Ir para o banner {{index}}',
        }}

        className="hero-swiper"

      >

        {activeBanners.map((banner) => {

          const Icon =
            bannerIcons[
              banner.id as keyof typeof bannerIcons
            ] || Gamepad2

          return (

            <SwiperSlide key={banner.id}>

              <div
                className="hero-slide"
                style={{
                  background: banner.background
                }}
              >

                {banner.desktopImage ? (

                  <button
                    type="button"
                    className="hero-image-button"
                    onClick={() =>
                      handleBannerClick(banner.title)
                    }
                  >

                    <picture>

                      {banner.mobileImage && (

                        <source
                          media="(max-width: 600px)"
                          srcSet={banner.mobileImage}
                        />

                      )}

                      <img
                        src={banner.desktopImage}
                        alt={banner.title}
                        className="hero-image"
                      />

                    </picture>

                  </button>

                ) : (

                  <div className="container hero-content">

                    <div className="hero-text">

                      <span className="hero-subtitle">
                        {banner.subtitle}
                      </span>

                      <h2 className="hero-title">
                        {banner.title}
                      </h2>

                      <p className="hero-description">
                        {banner.description}
                      </p>

                      <button
                        type="button"
                        className="hero-button"
                        onClick={() =>
                          handleBannerClick(banner.title)
                        }
                      >

                        {banner.buttonText}

                        <ArrowRight size={19} />

                      </button>

                    </div>

                    <div
                      className="hero-visual"
                      aria-hidden="true"
                    >

                      <div className="hero-circle">

                        <Icon strokeWidth={1.2} />

                      </div>

                    </div>

                  </div>

                )}

              </div>

            </SwiperSlide>
          )
        })}

      </Swiper>

    </section>

  )
}
