import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: {
      title: 'Funerária Vale das Araucárias — Assistência e Planos Funerários 24h',
      description:
        'Serviço e assistência funerária 24h em Araucária e Região Metropolitana de Curitiba. Planos funerários com cobertura nacional e atendimento humanizado.'
    }
  },
  {
    path: '/sobre-nos',
    name: 'sobre-nos',
    component: () => import('@/views/SobreNosView.vue'),
    meta: {
      title: 'Sobre Nós — Funerária Vale das Araucárias',
      description:
        'Conheça a história da Organização Social de Luto Vale das Araucárias desde 2016, nossa missão, visão, valores e estrutura 24 horas.'
    }
  },
  {
    path: '/planos-funerarios',
    name: 'planos',
    component: () => import('@/views/PlanosView.vue'),
    meta: {
      title: 'Planos Funerários — Funerária Vale das Araucárias',
      description:
        'Planos funerários individuais, familiares e para casas de repouso com cobertura nacional, sem taxa de adesão e migração sem carência.'
    }
  },
  {
    path: '/servicos',
    name: 'servicos',
    component: () => import('@/views/ServicosView.vue'),
    meta: {
      title: 'Serviços Funerários — Funerária Vale das Araucárias',
      description:
        'Cremação, sepultamento, translado nacional, capela, cerimonial, liberação de corpo, ornamentação e tanatopraxia em Araucária e região.'
    }
  },
  {
    path: '/produtos',
    name: 'produtos',
    component: () => import('@/views/ProdutosView.vue'),
    meta: {
      title: 'Produtos Funerários — Funerária Vale das Araucárias',
      description:
        'Urnas funerárias, coroas de flores naturais e artificiais, arranjos, ornamentação, roupas, véus e lápides para sepultura.'
    }
  },
  {
    path: '/responsabilidade-social',
    name: 'responsabilidade-social',
    component: () => import('@/views/ResponsabilidadeSocialView.vue'),
    meta: {
      title: 'Responsabilidade Social e Inovação — Funerária Vale das Araucárias',
      description:
        'Contratação digital com assinatura eletrônica, proteção LGPD e o projeto comunitário Abençoando Vidas em Vida.'
    }
  },
  {
    path: '/contato',
    name: 'contato',
    component: () => import('@/views/ContatoView.vue'),
    meta: {
      title: 'Contato e Plantão 24h — Funerária Vale das Araucárias',
      description:
        'Atendimento 24 horas pelo telefone e WhatsApp (41) 3590-0221. R. Marcelino Jasinski, 287 – Tindiquera, Araucária - PR.'
    }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth', top: 88 }
    }
    return { top: 0, behavior: 'smooth' }
  }
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
  const metaDesc = document.querySelector('meta[name="description"]')
  if (metaDesc && to.meta?.description) {
    metaDesc.setAttribute('content', to.meta.description)
  }
})

export default router
