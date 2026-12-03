
import {
  ShieldCheck,
  Truck,
  Headset
} from 'lucide-react'

import { FaWhatsapp } from 'react-icons/fa'

import { showInfo } from '../../utils/alerts'

import './Benefits.css'

const benefits = [
  {
    id: 1,

    icon: ShieldCheck,

    title: 'Pagamento rápido e seguro',

    description: 'Compre com tranquilidade',

    message:
      'Aceitamos PIX, cartão de crédito, débito e dinheiro.',
  },

  {
    id: 2,

    icon: Truck,

    title: 'Entrega grátis em Belém',

    description: 'Nas regiões atendidas',

    message:
      'Receba seus produtos com rapidez. Consulte nossa área de cobertura e disponibilidade de entrega.',
  },

  {
    id: 3,

    icon: FaWhatsapp,

    title: 'Atendimento via WhatsApp',

    description: 'Tire suas dúvidas e peça ajuda',

    message:
      'Entre em contato com nossa equipe para obter informações sobre produtos e pedidos.',
  },

  {
    id: 4,

    icon: Headset,

    title: 'Suporte especializado',

    description: 'Orientação na escolha certa',

    message:
      'Conte com nosso atendimento especializado para escolher o produto ideal para seu equipamento.',
  },
]

export default function Benefits() {

  function handleBenefit(
    title: string,
    message: string
  ) {
    showInfo(title, message)
  }

  return (

    <section
      className="bazuh-benefits"
      aria-label="Benefícios de comprar na BAZUH"
    >

      <div className="container">

        <div className="benefits-container">

          {benefits.map((benefit) => {

            const Icon = benefit.icon

            return (

              <button
                key={benefit.id}
                type="button"
                className="benefit-item"
                onClick={() =>
                  handleBenefit(
                    benefit.title,
                    benefit.message
                  )
                }
              >

                <div className="benefit-icon">

                  <Icon size={32} />

                </div>

                <div className="benefit-content">

                  <h3 className="benefit-title">
                    {benefit.title}
                  </h3>

                  <p className="benefit-description">
                    {benefit.description}
                  </p>

                </div>

              </button>

            )
          })}

        </div>

      </div>

    </section>

  )
}
