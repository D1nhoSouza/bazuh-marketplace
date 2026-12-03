
export const STORE_CONFIG = {

  platform: {

    name: 'BAZUH',

    domain: 'bazuh.com.br',

    url: 'https://bazuh.com.br',

    slogan: 'Tecnologia perto de você.',

    locale: 'pt-BR',

    currency: 'BRL',

    country: 'Brasil',

  },

  officialStore: {

    id: 1,

    name: 'BAZUH Tech',

    slug: 'bazuh',

    type: 'official',

    active: true,

  },

  contact: {

    whatsapp: '',

    email: '',

    instagram:
      'https://www.instagram.com/bazuhtech/',

    facebook: '',

  },

  company: {

    legalName: '',

    cnpj: '69.670.533/0001-87',

    city: 'Belém',

    state: 'PA',

    country: 'Brasil',

  },

  delivery: {

    localDelivery: true,

    nationalDelivery: false,

    freeShipping: true,

    estimatedHours: 2,

    supportedCities: [
      'Belém',
      'Ananindeua',
    ],

    requiresAddressValidation: true,

  },

} as const
