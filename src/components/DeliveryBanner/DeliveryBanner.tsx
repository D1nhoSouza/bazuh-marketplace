
import {
  Truck,
  MapPin,
  Clock3,
  ArrowRight,
  CheckCircle2
} from 'lucide-react'

import { showInfo } from '../../utils/alerts'

import './DeliveryBanner.css'

export default function DeliveryBanner() {

  function handleDelivery() {

    showInfo(
      'Entrega BAZUH',
      'Realizamos entregas em Belém e em regiões selecionadas de Ananindeua. Consulte a disponibilidade para seu endereço e o prazo de entrega.'
    )
  }

  return (

    <section
      className="bazuh-delivery"
      aria-label="Entregas BAZUH"
    >

      <div className="container">

        <div className="delivery-banner">

          {/* CONTEÚDO PRINCIPAL */}

          <div className="delivery-content">

            <span className="delivery-label">

              <MapPin size={15} />

              BAZUH DELIVERY

            </span>

            <h2 className="delivery-title">

              Comprou. Chegou.

            </h2>

            <p className="delivery-description">

              Sua tecnologia entregue em até
              2 horas em Belém, conforme
              disponibilidade.

            </p>

            {/* BENEFÍCIOS DA ENTREGA */}

            <div className="delivery-benefits">

              <span>

                <CheckCircle2 size={17} />

                Entrega grátis nas áreas atendidas

              </span>

              <span>

                <Clock3 size={17} />

                Agilidade na entrega

              </span>

            </div>

            {/* BOTÃO */}

            <button
              type="button"
              className="delivery-button"
              onClick={handleDelivery}
            >

              Consultar cobertura

              <ArrowRight size={18} />

            </button>

          </div>

          {/* ELEMENTO VISUAL */}

          <div
            className="delivery-visual"
            aria-hidden="true"
          >

            <div className="delivery-circle">

              <Truck strokeWidth={1.3} />

            </div>

            <div className="delivery-time">

              <Clock3 size={19} />

              <div>

                <strong>Até 2h</strong>

                <span>Consulte disponibilidade</span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

  )
}
