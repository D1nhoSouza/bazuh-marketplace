
import {
  Construction,
  ArrowLeft,
  Home
} from 'lucide-react'

import {
  Link,
  useNavigate
} from 'react-router-dom'

import { ROUTES } from '../../config/routes'

import './ComingSoon.css'

interface ComingSoonProps {

  title: string

  description?: string

}

export default function ComingSoon({

  title,

  description =
    'Estamos preparando esta funcionalidade.'

}: ComingSoonProps) {

  const navigate = useNavigate()

  return (

    <section className="coming-soon-page">

      <div className="container">

        <div className="coming-soon-card">

          <div className="coming-soon-icon">

            <Construction
              size={58}
              strokeWidth={1.5}
            />

          </div>

          <span className="coming-soon-label">

            BAZUH MARKETPLACE

          </span>

          <h1>{title}</h1>

          <p>{description}</p>

          <span className="coming-soon-status">

            Em desenvolvimento

          </span>

          <div className="coming-soon-actions">

            <button
              type="button"
              className="coming-soon-secondary"
              onClick={() => navigate(-1)}
            >

              <ArrowLeft size={18} />

              Voltar

            </button>

            <Link
              to={ROUTES.HOME}
              className="coming-soon-primary"
            >

              <Home size={18} />

              Página inicial

            </Link>

          </div>

        </div>

      </div>

    </section>

  )
}
