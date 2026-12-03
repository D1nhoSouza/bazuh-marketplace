
import { Link } from 'react-router-dom'

import {
  ChevronRight,
  Home
} from 'lucide-react'

import { ROUTES } from '../../config/routes'

import './Breadcrumb.css'


interface BreadcrumbItem {

  label: string

  to?: string
}


interface BreadcrumbProps {

  items: BreadcrumbItem[]
}


export default function Breadcrumb({

  items

}: BreadcrumbProps) {

  return (

    <nav

      className="bazuh-breadcrumb"

      aria-label="Caminho de navegação"

    >

      <Link

        to={ROUTES.HOME}

        className="breadcrumb-home"

      >

        <Home size={15} />

        Início

      </Link>

      {items.map((item, index) => (

        <span

          className="breadcrumb-item"

          key={index}

        >

          <ChevronRight

            size={14}

            className="breadcrumb-separator"

          />

          {item.to ? (

            <Link to={item.to}>

              {item.label}

            </Link>

          ) : (

            <span aria-current="page">

              {item.label}

            </span>

          )}

        </span>

      ))}

    </nav>

  )
}
