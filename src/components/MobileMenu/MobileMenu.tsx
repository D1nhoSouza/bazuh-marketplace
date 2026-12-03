
import { useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'

import {
  Menu,
  X,
  CircleUserRound,
  House,
  UserRound,
  Package,
  MapPin,
  LayoutGrid,
  Tag,
  Headset,
  ChevronRight,
  Truck
} from 'lucide-react'

import { showInfo } from '../../utils/alerts'

import './MobileMenu.css'

const menuItems = [
  {
    name: 'Início',
    icon: House,
  },
  {
    name: 'Minha conta',
    icon: UserRound,
  },
  {
    name: 'Meus pedidos',
    icon: Package,
  },
  {
    name: 'Meus endereços',
    icon: MapPin,
  },
  {
    name: 'Categorias',
    icon: LayoutGrid,
  },
  {
    name: 'Ofertas',
    icon: Tag,
  },
  {
    name: 'Entregas',
    icon: Truck,
  },
  {
    name: 'Atendimento',
    icon: Headset,
  },
]

export default function MobileMenu() {

  const [open, setOpen] = useState(false)

  function handleOption(name: string) {

    setOpen(false)

    if (name === 'Início') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })

      return
    }

    showInfo(
      name,
      'Funcionalidade disponível em breve.'
    )
  }

  return (

    <Dialog.Root
      open={open}
      onOpenChange={setOpen}
    >

      <Dialog.Trigger asChild>

        <button
          type="button"
          className="header-mobile-menu"
          aria-label="Abrir menu"
        >
          <Menu size={25} strokeWidth={1.8} />
        </button>

      </Dialog.Trigger>

      <Dialog.Portal>

        <Dialog.Overlay
          className="mobile-menu-overlay"
        />

        <Dialog.Content
          className="mobile-menu-panel"
          aria-describedby={undefined}
        >

          {/* CABEÇALHO DO MENU */}

          <div className="mobile-menu-header">

            <div className="mobile-menu-profile">

              <CircleUserRound
                size={44}
                strokeWidth={1.5}
              />

              <div>

                <Dialog.Title>
                  Olá, visitante!
                </Dialog.Title>

                <span>
                  Bem-vindo à BAZUH
                </span>

              </div>

              <Dialog.Close asChild>

                <button
                  className="mobile-menu-close"
                  aria-label="Fechar menu"
                >
                  <X size={24} />
                </button>

              </Dialog.Close>

            </div>

            <button
              className="mobile-menu-login"
              onClick={() => handleOption('Entrar')}
            >
              Entrar ou criar conta
            </button>

          </div>

          {/* NAVEGAÇÃO */}

          <nav className="mobile-menu-navigation">

            {menuItems.map((item) => {

              const Icon = item.icon

              return (

                <button
                  key={item.name}
                  className="mobile-menu-item"
                  onClick={() =>
                    handleOption(item.name)
                  }
                >

                  <Icon
                    size={21}
                    strokeWidth={1.8}
                  />

                  <span>{item.name}</span>

                  <ChevronRight
                    size={16}
                    className="mobile-menu-arrow"
                  />

                </button>

              )
            })}

          </nav>

          {/* RODAPÉ DO MENU */}

          <div className="mobile-menu-footer">

            <strong>BAZUH</strong>

            <span>
              Tecnologia perto de você.
            </span>

            <small>
              Belém, Pará
            </small>

          </div>

        </Dialog.Content>

      </Dialog.Portal>

    </Dialog.Root>
  )
}
