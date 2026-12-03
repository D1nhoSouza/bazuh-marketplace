
import { Link } from 'react-router-dom'

import { SearchX, Home } from 'lucide-react'

import { ROUTES } from '../../config/routes'

import '../ComingSoon/ComingSoon.css'

export default function NotFound() {

  return (

    <section className="coming-soon-page">

      <div className="container">

        <div className="coming-soon-card">

          <div className="coming-soon-icon">

            <SearchX
              size={58}
              strokeWidth={1.5}
            />

          </div>

          <span className="coming-soon-label">

            ERRO 404

          </span>

          <h1>Página não encontrada</h1>

          <p>

            A página que você procura não existe
            ou não está mais disponível.

          </p>

          <Link
            to={ROUTES.HOME}
            className="coming-soon-primary"
          >

            <Home size={18} />

            Voltar para a BAZUH

          </Link>

        </div>

      </div>

    </section>

  )
}
