
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'

import {
  Menu,
  ChevronDown,
  ChevronRight,
  Tag,
  Star,
  Sparkles,
  Truck,
  Headset,
  LayoutGrid,
  Gamepad2,
  Mouse,
  Keyboard,
  Headphones,
  Plug,
  Cable,
  BatteryCharging,
  Laptop,
  Router,
  HardDrive
} from 'lucide-react'

import { showInfo } from '../../utils/alerts'

import './Navbar.css'

/* CATEGORIAS DA BAZUH */

const categories = [
  {
    name: 'Todos os produtos',
    icon: LayoutGrid,
  },
  {
    name: 'Controles',
    icon: Gamepad2,
  },
  {
    name: 'Mouses',
    icon: Mouse,
  },
  {
    name: 'Teclados',
    icon: Keyboard,
  },
  {
    name: 'Fones e headsets',
    icon: Headphones,
  },
  {
    name: 'Fontes para notebook',
    icon: Plug,
  },
  {
    name: 'Cabos e adaptadores',
    icon: Cable,
  },
  {
    name: 'Carregadores',
    icon: BatteryCharging,
  },
  {
    name: 'Suportes e bases',
    icon: Laptop,
  },
  {
    name: 'Redes e conectividade',
    icon: Router,
  },
  {
    name: 'Armazenamento',
    icon: HardDrive,
  },
]

/* LINKS DE NAVEGAÇÃO */

const navigationItems = [
  {
    name: 'Ofertas',
    icon: Tag,
  },
  {
    name: 'Mais vendidos',
    icon: Star,
  },
  {
    name: 'Novidades',
    icon: Sparkles,
  },
  {
    name: 'Entrega grátis',
    icon: Truck,
  },
  {
    name: 'Contato',
    icon: Headset,
  },
]

export default function Navbar() {

  function handleNavigation(name: string) {
    showInfo(
      name,
      'Esta funcionalidade estará disponível em breve.'
    )
  }

  return (

    <nav
      className="bazuh-navbar"
      aria-label="Navegação principal"
    >

      <div className="container navbar-container">

        {/* MENU DE CATEGORIAS */}

        <DropdownMenu.Root>

          <DropdownMenu.Trigger asChild>

            <button
              type="button"
              className="navbar-item navbar-categories"
            >

              <Menu
                size={21}
                strokeWidth={1.8}
              />

              <span>Categorias</span>

              <ChevronDown
                size={15}
                className="categories-chevron"
              />

            </button>

          </DropdownMenu.Trigger>

          <DropdownMenu.Portal>

            <DropdownMenu.Content
              className="navbar-dropdown"
              side="bottom"
              align="start"
              sideOffset={8}
              collisionPadding={12}
            >

              <DropdownMenu.Label
                className="navbar-dropdown-label"
              >
                Departamentos BAZUH
              </DropdownMenu.Label>

              <DropdownMenu.Separator
                className="navbar-dropdown-separator"
              />

              {categories.map((category) => {

                const Icon = category.icon

                return (

                  <DropdownMenu.Item
                    key={category.name}
                    className="navbar-dropdown-item"
                    onSelect={() =>
                      handleNavigation(category.name)
                    }
                  >

                    <Icon
                      size={20}
                      strokeWidth={1.8}
                    />

                    <span>{category.name}</span>

                    <ChevronRight
                      size={14}
                      className="dropdown-arrow"
                    />

                  </DropdownMenu.Item>

                )
              })}

            </DropdownMenu.Content>

          </DropdownMenu.Portal>

        </DropdownMenu.Root>

        {/* LINKS PRINCIPAIS */}

        {navigationItems.map((item) => {

          const Icon = item.icon

          return (

            <button
              type="button"
              key={item.name}
              className="navbar-item"
              onClick={() =>
                handleNavigation(item.name)
              }
            >

              <Icon
                size={21}
                strokeWidth={1.8}
              />

              <span>{item.name}</span>

            </button>

          )
        })}

      </div>

    </nav>
  )
}
