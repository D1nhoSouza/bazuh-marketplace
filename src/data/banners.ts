
import type { Banner } from '../types/banner'
import banner01 from '../assets/banners/banner-01.png'

export const banners: Banner[] = [
  {
    id: 1,

    subtitle: 'BAZUH GAMER',

    title: 'Seu setup começa aqui.',

    description:
      'Ofertas em acessórios e periféricos gamer.',

    buttonText: 'Confira as ofertas',

    link: '/ofertas',

    desktopImage: banner01,
    mobileImage: banner01,

    background:
      'linear-gradient(110deg, #06388d, #0066ff)',

    active: true,

    position: 1,
  },

  {
    id: 2,

    subtitle: 'ACESSÓRIOS BAZUH',

    title: 'Energia para sua tecnologia.',

    description:
      'Fontes, cabos, carregadores e muito mais.',

    buttonText: 'Ver produtos',

    link: '/produtos',

    background:
      'linear-gradient(110deg, #092c75, #1b56d9)',

    active: true,

    position: 2,
  },

  {
    id: 3,

    subtitle: 'BAZUH DELIVERY',

    title: 'Comprou. Chegou.',

    description:
      'Entrega rápida e grátis nas áreas atendidas.',

    buttonText: 'Saiba mais',

    link: '/entregas',

    background:
      'linear-gradient(110deg, #06388d, #0099dd)',

    active: true,

    position: 3,
  },
]
