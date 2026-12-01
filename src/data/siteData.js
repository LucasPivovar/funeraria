export const SITE_INFO = {
  brandName: 'Funerária Vale das Araucárias',
  organizationName: 'Organização Social de Luto Vale das Araucárias',
  phoneDisplay: '(41) 3590-0221',
  phoneHref: 'tel:+554135900221',
  whatsappNumber: '554135900221',
  whatsappBase: 'https://wa.me/554135900221',
  email: 'contato@funerariavaledasaraucarias.com.br',
  address: 'R. Marcelino Jasinski, 287',
  neighborhood: 'Tindiquera',
  cityState: 'Araucária - PR',
  fullAddress: 'R. Marcelino Jasinski, 287 – Tindiquera, Araucária - PR',
  mapsUrl: 'https://goo.gl/maps/ZHoh7yvEZcC92jZQ6',
  facebookUrl: 'https://www.facebook.com/funerariavaledasaraucarias/?locale=pt_BR',
  instagramUrl: 'https://www.instagram.com/lutovaledasaraucarias',
  serviceHours: 'Atendimento 24 horas'
}

export function buildWhatsAppUrl(message) {
  return `${SITE_INFO.whatsappBase}?text=${encodeURIComponent(message)}`
}

export const PLANS = [
  {
    id: 'plano-1',
    name: 'Plano 1',
    subtitle: 'Para 1 Pessoa',
    price: 35,
    priceFormatted: 'R$ 35,00',
    period: 'Mensal',
    coverage: 'Cobertura Nacional',
    peopleLimit: '1 pessoa (titular)',
    cremation: false,
    transferKm: '100 km',
    transferDetail: '50 km ida + 50 km volta',
    gracePeriod: 'Sem carência migrando seu plano para o nosso',
    notes: 'Cemitério por conta do associado.',
    featured: false,
    features: [
      'Assistência funeral com cobertura nacional',
      'Sem carência na migração de outro plano',
      'Translado de até 100 km (50 km ida, 50 km volta)',
      'Atendimento 24h e liberação de corpo'
    ]
  },
  {
    id: 'plano-2',
    name: 'Plano 2',
    subtitle: 'Até 8 Pessoas',
    price: 85,
    priceFormatted: 'R$ 85,00',
    period: 'Mensal',
    coverage: 'Cobertura Nacional',
    peopleLimit: 'Até 8 pessoas',
    cremation: false,
    transferKm: '150 km',
    transferDetail: '75 km ida + 75 km volta',
    gracePeriod: 'Sem carência migrando seu plano para o nosso',
    notes: 'Cemitério por conta do associado.',
    featured: false,
    features: [
      'Proteção familiar para até 8 pessoas',
      'Cobertura nacional e atendimento 24 horas',
      'Sem carência na migração de outro plano',
      'Translado de até 150 km (75 km ida, 75 km volta)'
    ]
  },
  {
    id: 'plano-3',
    name: 'Plano 3',
    subtitle: 'Até 12 Pessoas',
    price: 120,
    priceFormatted: 'R$ 120,00',
    period: 'Mensal',
    coverage: 'Cobertura Nacional',
    peopleLimit: 'Até 12 pessoas',
    cremation: true,
    transferKm: '300 km',
    transferDetail: '150 km ida + 150 km volta',
    gracePeriod: 'Sem carência migrando seu plano para o nosso',
    notes: 'Cemitério por conta do associado.',
    featured: true,
    features: [
      'Proteção ampliada para até 12 pessoas',
      'Inclui opção de Cremação',
      'Cobertura nacional e sem taxa de adesão',
      'Translado de até 300 km (150 km ida, 150 km volta)'
    ]
  },
  {
    id: 'plano-4',
    name: 'Plano 4',
    subtitle: 'Até 20 Pessoas',
    price: 180,
    priceFormatted: 'R$ 180,00',
    period: 'Mensal',
    coverage: 'Cobertura Nacional',
    peopleLimit: 'Até 20 pessoas',
    cremation: true,
    transferKm: '500 km',
    transferDetail: '250 km ida + 250 km volta',
    gracePeriod: 'Sem carência migrando seu plano para o nosso',
    notes:
      'Cemitério por conta do associado. Modalidade disponível apenas para atendimento na Região Metropolitana de Curitiba (raio de até 70 km). Consulte condições sobre carência para Curitiba.',
    featured: false,
    features: [
      'Cobertura para grupos familiares de até 20 pessoas',
      'Inclui opção de Cremação',
      'Translado estendido de até 500 km (250 km ida, 250 km volta)',
      'Atendimento na Região Metropolitana de Curitiba (até 70 km)'
    ]
  },
  {
    id: 'especial',
    name: 'Plano Especial',
    subtitle: 'Casa de Repouso',
    price: 200,
    priceFormatted: 'R$ 200,00',
    period: 'Mensal',
    coverage: 'Cobertura Nacional',
    peopleLimit: 'Dedicado para Casas de Repouso e Terceira Idade',
    cremation: true,
    transferKm: '500 km',
    transferDetail: '250 km ida + 250 km volta',
    gracePeriod: 'Consulte condições personalizadas',
    notes: 'Planejamento preventivo dedicado para instituições e residentes na terceira idade.',
    featured: false,
    features: [
      'Desenvolvido especialmente para Casas de Repouso',
      'Inclui Cremação e Cobertura Nacional',
      'Translado de até 500 km (250 km ida, 250 km volta)',
      'Assistência completa evitando custos individuais elevados'
    ]
  }
]

export const PLAN_INCLUDED_ITEMS = [
  'Atendimento 24h com central de plantão humanizada',
  'Assistência profissional completa para liberação do corpo',
  'Translado conforme quilometragem do plano contratado',
  'Urna (caixão) ref. 7 com acabamento envernizado, forro interno em tecido com babado de renda e porte adequado',
  'Ornamentação completa da urna com flores naturais ou artificiais',
  'Véu em tule',
  'Paramentos (suportes e castiçais) respeitando o credo religioso da família',
  '01 coroa de flores naturais',
  'Carro funeral para cortejo',
  'Livro de presença em velório'
]

export const SERVICES = [
  {
    slug: 'cremacao',
    title: 'Cremação',
    category: 'Despedida',
    image: '/images/servico-cremacao.jpg',
    summary:
      'Orientação completa, documentação e execução do processo crematório com respeito, discrição e amparo à família.'
  },
  {
    slug: 'sepultamento',
    title: 'Sepultamento',
    category: 'Despedida',
    image: '/images/servico-sepultamento.jpg',
    summary:
      'Coordenação integral junto aos cemitérios municipais e particulares de Araucária e região, cuidando de cada trâmite.'
  },
  {
    slug: 'translado',
    title: 'Translado Nacional',
    category: 'Logística',
    image: '/images/servico-translado.jpg',
    summary:
      'Transporte funerário seguro e regulamentado em âmbito municipal, intermunicipal e nacional com veículos preparados.'
  },
  {
    slug: 'capela-para-velorio',
    title: 'Capela para Velório',
    category: 'Estrutura',
    image: '/images/capela-velorio.jpg',
    summary:
      'Reserva e preparação de ambiente acolhedor, sereno e reservado para que familiares e amigos prestem suas homenagens.'
  },
  {
    slug: 'cerimonial-para-velorio',
    title: 'Cerimonial para Velório',
    category: 'Homenagem',
    image: '/images/servico-cerimonial.jpg',
    summary:
      'Condução respeitosa da cerimônia de despedida em Araucária e Curitiba, alinhada às tradições e crenças da família.'
  },
  {
    slug: 'ornamentacao-de-velorio',
    title: 'Ornamentação e Paramentos',
    category: 'Homenagem',
    image: '/images/flores-homenagem.jpg',
    summary:
      'Disposição de flores, castiçais, suportes e paramentos adequados ao credo religioso, garantindo sobriedade e dignidade.'
  },
  {
    slug: 'liberacao-de-corpo',
    title: 'Liberação de Corpo',
    category: 'Assessoria',
    image: '/images/servico-translado.jpg',
    summary:
      'Agentes especializados cuidam de toda a burocracia junto ao serviço funerário municipal, hospitais e órgãos competentes.'
  },
  {
    slug: 'montagem-e-manutencao',
    title: 'Montagem e Manutenção de Velório',
    category: 'Estrutura',
    image: '/images/capela-velorio.jpg',
    summary:
      'Instalação cuidadosa de toda a estrutura do velório e acompanhamento contínuo durante todo o período de despedida.'
  },
  {
    slug: 'tanatopraxia',
    title: 'Tanatopraxia em Araucária',
    category: 'Preparação',
    image: '/images/servico-cerimonial.jpg',
    summary:
      'Procedimento técnico de conservação e preparação realizado por profissionais qualificados para preservar a serenidade.'
  }
]

export const PRODUCTS = [
  {
    slug: 'urnas-funerarias',
    title: 'Urnas Funerárias',
    type: 'Cerimonial',
    summary:
      'Modelos com acabamento envernizado, forro interno em tecido e dimensões adequadas para cada necessidade.'
  },
  {
    slug: 'coroa-de-flores',
    title: 'Coroa de Flores',
    type: 'Naturais e Artificiais',
    summary:
      'Coroas confeccionadas com flores frescas naturais ou artificiais de alta durabilidade, com faixa de homenagem personalizada.'
  },
  {
    slug: 'ornamentacao-funeraria',
    title: 'Ornamentação Funerária',
    type: 'Naturais e Artificiais',
    summary:
      'Composição floral completa para urna e ambiente do velório, equilibrando delicadeza e sobriedade.'
  },
  {
    slug: 'arranjos-funerarios',
    title: 'Arranjos Funerários',
    type: 'Naturais e Artificiais',
    summary:
      'Arranjos florais preparados para capelas, altares e homenagens póstumas em opções naturais ou permanentes.'
  },
  {
    slug: 'roupas-para-funeral',
    title: 'Roupas para Funeral',
    type: 'Vestuário',
    summary:
      'Vestimentas sociais e discretas selecionadas para oferecer apresentação respeitosa e serena.'
  },
  {
    slug: 'veus-para-funeral',
    title: 'Véus para Funeral',
    type: 'Cerimonial',
    summary:
      'Véus em tule e rendas delicadas para composição tradicional da urna durante o velório.'
  },
  {
    slug: 'lapides-para-sepultura',
    title: 'Lápides para Sepultura',
    type: 'Memorial',
    summary:
      'Placas e lápides gravadas com cuidado para eternizar a memória e identificação do ente querido.'
  }
]

export const ABOUT_VALUES = [
  {
    title: 'Missão',
    description:
      'Ajudar nossos associados e suas famílias a garantir um funeral e sepultamento digno aos seus entes queridos, sem que tenham gastos desnecessários.'
  },
  {
    title: 'Visão',
    description:
      'Liderar no mercado de planos e serviços funerários no Brasil, mantendo proximidade local e padrão elevado de acolhimento.'
  },
  {
    title: 'Valores',
    description:
      'Transparência total na contratação, excelência em cada etapa do serviço e valor justo que cabe no orçamento familiar.'
  }
]
