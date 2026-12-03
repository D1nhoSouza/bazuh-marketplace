
import {
  MapPin,
  ShieldCheck,
  CreditCard,
  Banknote,
  ArrowUp,
  Headset,
  Truck
} from 'lucide-react'

import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaCcVisa,
  FaCcMastercard
} from 'react-icons/fa'

import { FaPix } from 'react-icons/fa6'

import { Link } from 'react-router-dom'

import { showInfo } from '../../utils/alerts'

import './Footer.css'

/* LINKS INSTITUCIONAIS */

const institutionalLinks = [
  'Sobre a BAZUH',
  'Política de privacidade',
  'Termos de uso',
  'Trocas e garantias',
  'Política de entrega',
]

/* LINKS DA CONTA */

const accountLinks = [
  'Entrar ou cadastrar',
  'Meus pedidos',
  'Meus endereços',
  'Meus favoritos',
  'Meu carrinho',
]

/* LINKS DE ATENDIMENTO */

const supportLinks = [
  'Fale conosco',
  'Perguntas frequentes',
  'Consultar entrega',
  'Formas de pagamento',
]

export default function Footer() {

  const currentYear = new Date().getFullYear()

  function handleNavigation(name: string) {

    showInfo(
      name,
      'Esta funcionalidade estará disponível em breve.'
    )
  }

  function handleWhatsApp() {

    showInfo(
      'Atendimento BAZUH',
      'Nosso canal de atendimento será integrado em breve.'
    )
  }

  function scrollToTop() {

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (

    <footer className="bazuh-footer">

      {/* VOLTAR AO TOPO */}

      <button
        type="button"
        className="footer-back-top"
        onClick={scrollToTop}
      >

        <ArrowUp size={17} />

        Voltar ao topo

      </button>

      {/* CONTEÚDO PRINCIPAL */}

      <div className="container">

        <div className="footer-main">

          {/* SOBRE A BAZUH */}

          <div className="footer-brand">

            <Link
              to="/"
              className="footer-logo"
              aria-label="Página inicial BAZUH"
            >

              BAZUH

            </Link>

            <strong className="footer-slogan">

              Tecnologia perto de você.

            </strong>

            <p className="footer-description">

              Sua loja online de tecnologia,
              acessórios e periféricos com
              atendimento especializado e
              entrega rápida em Belém.

            </p>

            <div className="footer-location">

              <MapPin size={17} />

              <span>Belém, Pará — Brasil</span>

            </div>

            {/* REDES SOCIAIS */}

            <div className="footer-socials">

              <a
                href="https://www.instagram.com/bazuhtech/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da BAZUH"
                className="footer-social-button"
              >

                <FaInstagram size={19} />

              </a>

              <button
                type="button"
                className="footer-social-button"
                onClick={() =>
                  handleNavigation('Facebook')
                }
                aria-label="Facebook da BAZUH"
              >

                <FaFacebookF size={17} />

              </button>

              <button
                type="button"
                className="footer-social-button"
                onClick={handleWhatsApp}
                aria-label="WhatsApp da BAZUH"
              >

                <FaWhatsapp size={20} />

              </button>

            </div>

          </div>

          {/* INSTITUCIONAL */}

          <div className="footer-column">

            <h3>Institucional</h3>

            <ul className="footer-links">

              {institutionalLinks.map((name) => (

                <li key={name}>

                  <button
                    type="button"
                    onClick={() =>
                      handleNavigation(name)
                    }
                  >

                    {name}

                  </button>

                </li>

              ))}

            </ul>

          </div>

          {/* MINHA CONTA */}

          <div className="footer-column">

            <h3>Minha conta</h3>

            <ul className="footer-links">

              {accountLinks.map((name) => (

                <li key={name}>

                  <button
                    type="button"
                    onClick={() =>
                      handleNavigation(name)
                    }
                  >

                    {name}

                  </button>

                </li>

              ))}

            </ul>

          </div>

          {/* ATENDIMENTO */}

          <div className="footer-column">

            <h3>Atendimento</h3>

            <button
              type="button"
              className="footer-whatsapp"
              onClick={handleWhatsApp}
            >

              <FaWhatsapp size={24} />

              <div>

                <strong>Fale pelo WhatsApp</strong>

                <span>Atendimento BAZUH</span>

              </div>

            </button>

            <ul className="footer-links">

              {supportLinks.map((name) => (

                <li key={name}>

                  <button
                    type="button"
                    onClick={() =>
                      handleNavigation(name)
                    }
                  >

                    {name}

                  </button>

                </li>

              ))}

            </ul>

          </div>

        </div>

        {/* PAGAMENTOS E SEGURANÇA */}

        <div className="footer-services">

          {/* FORMAS DE PAGAMENTO */}

          <div className="footer-payments">

            <h3>Formas de pagamento</h3>

            <div className="footer-payment-methods">

              <div className="footer-payment"
                aria-label="PIX"
                title="PIX"
              >

                <FaPix size={23} color="#00bdae" />

                <span>PIX</span>

              </div>

              <div className="footer-payment"
                aria-label="Visa"
                title="Visa"
              >

                <FaCcVisa size={32} color="#1434cb" />

              </div>

              <div className="footer-payment"
                aria-label="Mastercard"
                title="Mastercard"
              >

                <FaCcMastercard
                  size={32}
                  color="#172033"
                />

              </div>

              <div className="footer-payment"
                aria-label="Cartão de débito"
                title="Débito"
              >

                <CreditCard size={21} />

                <span>Débito</span>

              </div>

              <div className="footer-payment"
                aria-label="Dinheiro"
                title="Dinheiro"
              >

                <Banknote size={22} />

                <span>Dinheiro</span>

              </div>

            </div>

          </div>

          {/* CONFIANÇA */}

          <div className="footer-security">

            <h3>Compre com tranquilidade</h3>

            <div className="footer-security-items">

              <div className="footer-security-item">

                <ShieldCheck size={28} />

                <span>
                  Pagamento seguro
                </span>

              </div>

              <div className="footer-security-item">

                <Headset size={28} />

                <span>
                  Suporte especializado
                </span>

              </div>

              <div className="footer-security-item">

                <Truck size={28} />

                <span>
                  Entrega local
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* DIREITOS RESERVADOS */}

      <div className="footer-bottom">

        <div className="container footer-bottom-container">

          <div className="footer-company">

            <p>

              © {currentYear} BAZUH.
              Todos os direitos reservados.

            </p>

            <span>

              Comércio eletrônico — Belém, Pará, Brasil.

            </span>

          </div>

          <div className="footer-bottom-links">

            <button
              type="button"
              onClick={() =>
                handleNavigation('Termos de uso')
              }
            >

              Termos de uso

            </button>

            <span>|</span>

            <button
              type="button"
              onClick={() =>
                handleNavigation('Privacidade')
              }
            >

              Privacidade

            </button>

          </div>

        </div>

      </div>

    </footer>

  )
}
