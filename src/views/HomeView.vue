<template>
  <div ref="pageRef">
    <!-- Hero Institucional Limpo (Sem caixa flutuante nem bolinha pulsante) -->
    <section class="hero">
      <img
        src="/images/hero-araucaria.jpg"
        alt="Vale com araucárias sob luz da manhã em Araucária, Paraná"
        class="hero-bg"
      />
      <div class="hero-scrim" aria-hidden="true"></div>

      <div class="container hero-inner">
        <div class="hero-copy">
          <h1 data-hero>Assistência funerária 24h e planos familiares em Araucária.</h1>
          <p class="hero-lead" data-hero>
            Desde 2016 atendendo famílias de Araucária e Região Metropolitana de Curitiba com
            estrutura própria, atendimento humanizado e planos com cobertura nacional.
          </p>

          <div class="hero-actions" data-hero>
            <RouterLink to="/planos-funerarios" class="btn btn-bronze btn-lg">
              Ver planos funerários
            </RouterLink>
            <a :href="SITE_INFO.phoneHref" class="btn btn-hero-light btn-lg tabular-nums">
              <Phone :size="16" :stroke-width="2" />
              Plantão 24h: {{ SITE_INFO.phoneDisplay }}
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Faixa de Acesso Rápido -->
    <section class="trust-bar">
      <div class="container trust-grid">
        <a :href="SITE_INFO.phoneHref" class="trust-item">
          <Phone :size="19" :stroke-width="1.8" />
          <div>
            <strong>Informar óbito — 24h</strong>
            <span class="tabular-nums">{{ SITE_INFO.phoneDisplay }}</span>
          </div>
        </a>

        <a :href="emergencyWaUrl" target="_blank" rel="noopener noreferrer" class="trust-item">
          <MessageCircle :size="19" :stroke-width="1.8" />
          <div>
            <strong>Atendimento no WhatsApp</strong>
            <span>Dúvidas, planos e 2ª via</span>
          </div>
        </a>

        <RouterLink to="/planos-funerarios" class="trust-item">
          <ShieldCheck :size="19" :stroke-width="1.8" />
          <div>
            <strong>Planos sem taxa de adesão</strong>
            <span>A partir de R$ 35,00 por mês</span>
          </div>
        </RouterLink>

        <RouterLink to="/produtos" class="trust-item">
          <Flower2 :size="19" :stroke-width="1.8" />
          <div>
            <strong>Coroas e arranjos</strong>
            <span>Flores naturais e artificiais</span>
          </div>
        </RouterLink>
      </div>
    </section>

    <!-- Sobre a Empresa -->
    <section class="section">
      <div class="container split-feature" data-reveal>
        <div class="media-wrap">
          <img
            src="/images/capela-velorio.jpg"
            alt="Capela para velório da Funerária Vale das Araucárias"
            class="feature-photo"
            loading="lazy"
          />
        </div>

        <div class="copy-wrap">
          <h2>Mais de uma década de respeito às famílias de Araucária</h2>
          <p>
            A <strong>{{ SITE_INFO.organizationName }}</strong> iniciou suas atividades em abril de
            2016, no bairro Campina da Barra, oferecendo planos de assistência funeral. Com o
            tempo, ampliamos nossa estrutura para atendimento funeral próprio e sede no bairro
            Tindiquera.
          </p>
          <p>
            Nossa equipe cuida de toda a documentação, liberação junto ao serviço funerário
            municipal, translado e organização do velório, evitando burocracias para a família em um
            momento delicado.
          </p>

          <ul class="check-list">
            <li>
              <Check :size="16" :stroke-width="2.2" />
              <span>Central de plantão 24 horas por telefone e WhatsApp</span>
            </li>
            <li>
              <Check :size="16" :stroke-width="2.2" />
              <span>Sem taxa de adesão e sem carência na migração de outro plano</span>
            </li>
            <li>
              <Check :size="16" :stroke-width="2.2" />
              <span>Contratação digital com assinatura eletrônica e proteção LGPD</span>
            </li>
          </ul>

          <RouterLink to="/sobre-nos" class="btn btn-outline">
            Conheça nossa história
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Serviços Funerários com Fotografias -->
    <section class="section section-surface">
      <div class="container">
        <div class="section-head" data-reveal>
          <div>
            <h2>Serviços funerários</h2>
            <p class="section-sub">
              Atendimento completo em Araucária, Curitiba, Região Metropolitana e translado
              nacional.
            </p>
          </div>
          <RouterLink to="/servicos" class="btn btn-outline">
            Ver todos os {{ SERVICES.length }} serviços
          </RouterLink>
        </div>

        <div class="services-photo-grid" data-stagger>
          <article
            v-for="service in SERVICES.slice(0, 6)"
            :key="service.slug"
            data-stagger-item
            data-card
            class="service-photo-card"
          >
            <div class="service-img-wrap">
              <img :src="service.image" :alt="service.title" loading="lazy" />
            </div>
            <div class="service-card-body">
              <h3>{{ service.title }}</h3>
              <p>{{ service.summary }}</p>
              <a
                :href="serviceWaUrl(service)"
                target="_blank"
                rel="noopener noreferrer"
                class="service-link"
              >
                Falar sobre este serviço
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Planos Funerários (Design sóbrio, sem truque de card escuro/pílula) -->
    <section class="section">
      <div class="container">
        <div class="section-head" data-reveal>
          <div>
            <h2>Planos funerários com cobertura nacional</h2>
            <p class="section-sub">
              Escolha a opção ideal para você ou sua família. Contratação simples pelo WhatsApp, sem
              taxa de adesão.
            </p>
          </div>

          <div class="plan-tabs" role="tablist" aria-label="Filtrar planos">
            <button
              v-for="tab in planTabs"
              :key="tab.id"
              type="button"
              role="tab"
              :aria-selected="activePlanTab === tab.id"
              class="plan-tab"
              :class="{ 'is-active': activePlanTab === tab.id }"
              @click="activePlanTab = tab.id"
            >
              {{ tab.label }}
            </button>
          </div>
        </div>

        <div class="plans-strip" data-stagger>
          <article
            v-for="plan in visiblePlans"
            :key="plan.id"
            data-stagger-item
            data-card
            class="plan-col"
            :class="{ 'is-featured': plan.featured }"
          >
            <div class="plan-header">
              <div>
                <h3>{{ plan.name }}</h3>
                <p class="plan-sub">{{ plan.subtitle }}</p>
              </div>
              <span v-if="plan.featured" class="plan-highlight-label">Mais escolhido</span>
            </div>

            <div class="plan-price-line">
              <strong class="tabular-nums">{{ plan.priceFormatted }}</strong>
              <span>/ mês</span>
            </div>

            <ul class="plan-list">
              <li v-for="feat in plan.features" :key="feat">
                <Check :size="15" :stroke-width="2.2" />
                <span>{{ feat }}</span>
              </li>
            </ul>

            <p class="plan-note">{{ plan.notes }}</p>

            <a
              :href="planWaUrl(plan)"
              target="_blank"
              rel="noopener noreferrer"
              class="btn"
              :class="plan.featured ? 'btn-bronze' : 'btn-primary'"
            >
              Contratar {{ plan.name }}
            </a>
          </article>
        </div>
      </div>
    </section>

    <!-- Flores e Produtos -->
    <section class="section section-surface">
      <div class="container split-feature" data-reveal>
        <div class="copy-wrap">
          <h2>Coroas de flores, urnas e homenagens</h2>
          <p>
            Disponibilizamos coroas de flores naturais e artificiais, arranjos, ornamentação
            completa para velório, urnas com acabamento envernizado, véus, roupas para funeral e
            lápides para sepultura.
          </p>
          <div class="inline-actions">
            <RouterLink to="/produtos" class="btn btn-primary">
              Ver catálogo de produtos
            </RouterLink>
            <a
              :href="flowersWaUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-outline"
            >
              Encomendar no WhatsApp
            </a>
          </div>
        </div>

        <div class="media-wrap">
          <img
            src="/images/flores-homenagem.jpg"
            alt="Coroa e arranjo de flores brancas para homenagem"
            class="feature-photo"
            loading="lazy"
          />
        </div>
      </div>
    </section>

    <!-- Localização e Atendimento Presencial -->
    <section class="section">
      <div class="container location-grid" data-reveal>
        <div class="location-info">
          <h2>Onde estamos em Araucária</h2>
          <p>
            Atendemos presencialmente em nossa sede no bairro Tindiquera e mantemos plantão 24 horas
            por telefone e WhatsApp.
          </p>

          <dl class="location-details">
            <div>
              <dt>Endereço</dt>
              <dd>{{ SITE_INFO.fullAddress }}</dd>
            </div>
            <div>
              <dt>Telefone e WhatsApp 24h</dt>
              <dd class="tabular-nums">{{ SITE_INFO.phoneDisplay }}</dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>{{ SITE_INFO.email }}</dd>
            </div>
          </dl>

          <div class="inline-actions">
            <a
              :href="emergencyWaUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              Falar no WhatsApp 24h
            </a>
            <a
              :href="SITE_INFO.mapsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-outline"
            >
              Abrir no Google Maps
            </a>
          </div>
        </div>

        <div class="map-frame">
          <iframe
            title="Localização da Funerária Vale das Araucárias"
            src="https://maps.google.com/maps?q=Rua%20Marcelino%20Jasinski%2C%20287%20-%20Tindiquera%2C%20Araucaria%20-%20PR&t=&z=15&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { Check, Flower2, MessageCircle, Phone, ShieldCheck } from 'lucide-vue-next'
import { useEditorialMotion } from '@/composables/useEditorialMotion'
import { PLANS, SERVICES, SITE_INFO, buildWhatsAppUrl } from '@/data/siteData'

const pageRef = ref(null)
useEditorialMotion(pageRef)

const activePlanTab = ref('principais')
const planTabs = [
  { id: 'principais', label: 'Mais procurados' },
  { id: 'cremacao', label: 'Com Cremação' },
  { id: 'todos', label: 'Todos os 5 planos' }
]

const visiblePlans = computed(() => {
  if (activePlanTab.value === 'cremacao') return PLANS.filter((p) => p.cremation)
  if (activePlanTab.value === 'todos') return PLANS
  return PLANS.slice(0, 3)
})

const emergencyWaUrl = buildWhatsAppUrl(
  'Olá! Gostaria de atendimento 24h da Funerária Vale das Araucárias.'
)

const flowersWaUrl = buildWhatsAppUrl(
  'Olá! Gostaria de informações para encomendar uma coroa de flores ou arranjo.'
)

function planWaUrl(plan) {
  return buildWhatsAppUrl(
    `Olá! Gostaria de contratar ou saber mais sobre o ${plan.name} (${plan.subtitle} - ${plan.priceFormatted}/mês).`
  )
}

function serviceWaUrl(service) {
  return buildWhatsAppUrl(
    `Olá! Gostaria de orientações sobre o serviço de ${service.title} da Funerária Vale das Araucárias.`
  )
}
</script>

<style scoped>
/* Hero Institucional Limpo */
.hero {
  position: relative;
  min-height: 520px;
  display: flex;
  align-items: center;
  padding-block: 72px 84px;
  overflow: hidden;
  background-color: var(--bg-deep);
}

@media (min-width: 1024px) {
  .hero {
    min-height: 74vh;
    padding-block: 96px 108px;
  }
}

.hero-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(0, 38, 34, 0.88) 0%,
    rgba(0, 46, 42, 0.65) 48%,
    rgba(0, 38, 34, 0.18) 100%
  );
}

.hero-inner {
  position: relative;
  z-index: 2;
}

.hero-copy {
  max-width: 680px;
}

.hero-copy h1 {
  color: #ffffff;
  font-size: clamp(2.15rem, 4.4vw, 3.65rem);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.025em;
  margin-bottom: 18px;
}

.hero-lead {
  color: rgba(255, 255, 255, 0.92);
  font-size: clamp(1rem, 1.3vw, 1.15rem);
  line-height: 1.65;
  max-width: 56ch;
  margin-bottom: 30px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.btn-lg {
  padding: 13px 26px;
  font-size: 14.5px;
}

.btn-hero-light {
  background-color: rgba(255, 255, 255, 0.14);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.48);
  backdrop-filter: blur(6px);
}

@media (hover: hover) {
  .btn-hero-light:hover {
    background-color: rgba(255, 255, 255, 0.24);
    border-color: #ffffff;
  }
}

/* Faixa de Acesso Rápido */
.trust-bar {
  background-color: #ffffff;
  border-bottom: 1px solid var(--border-hairline);
}

.trust-grid {
  display: grid;
  grid-template-columns: 1fr;
}

@media (min-width: 640px) {
  .trust-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .trust-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.trust-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 20px 0;
  border-bottom: 1px solid var(--border-hairline);
}

.trust-item:last-child {
  border-bottom: 0;
}

@media (min-width: 1024px) {
  .trust-item {
    padding: 22px 24px;
    border-bottom: 0;
    border-right: 1px solid var(--border-hairline);
  }
  .trust-item:first-child {
    padding-left: 0;
  }
  .trust-item:last-child {
    border-right: 0;
    padding-right: 0;
  }
}

.trust-item svg {
  flex-shrink: 0;
  color: var(--bg-deep);
}

.trust-item strong {
  display: block;
  font-size: 14.5px;
  font-weight: 700;
  color: var(--text-primary);
}

.trust-item span {
  display: block;
  font-size: 13.5px;
  color: var(--text-secondary);
}

@media (hover: hover) {
  .trust-item:hover strong {
    color: var(--bg-deep);
    text-decoration: underline;
  }
}

/* Split Sections */
.split-feature {
  display: grid;
  gap: 36px;
  align-items: center;
}

@media (min-width: 960px) {
  .split-feature {
    grid-template-columns: 1.05fr 0.95fr;
    gap: 64px;
  }
}

.media-wrap {
  border-radius: var(--radius-md);
  overflow: hidden;
}

.feature-photo {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  transition: transform 420ms cubic-bezier(0.23, 1, 0.32, 1);
}

@media (hover: hover) {
  .media-wrap:hover .feature-photo {
    transform: scale(1.04);
  }
}

.copy-wrap h2 {
  font-size: clamp(1.75rem, 2.8vw, 2.4rem);
  margin-bottom: 14px;
}

.copy-wrap p {
  color: var(--text-secondary);
  margin-bottom: 16px;
  max-width: 60ch;
}

.check-list {
  list-style: none;
  margin: 0 0 26px;
  padding: 0;
  display: grid;
  gap: 10px;
}

.check-list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14.5px;
  color: var(--text-primary);
}

.check-list svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--accent-green);
}

.inline-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* Serviços com Fotografias */
.section-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 32px;
}

.section-head h2 {
  font-size: clamp(1.75rem, 2.8vw, 2.4rem);
  margin-bottom: 6px;
}

.section-sub {
  color: var(--text-secondary);
  max-width: 58ch;
}

.services-photo-grid {
  display: grid;
  gap: 24px;
  grid-template-columns: 1fr;
}

@media (min-width: 640px) {
  .services-photo-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1080px) {
  .services-photo-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.service-photo-card {
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: box-shadow 220ms ease-out, border-color 180ms ease-out;
}

@media (hover: hover) {
  .service-photo-card:hover {
    border-color: var(--border-strong);
    box-shadow: 0 12px 26px rgba(0, 45, 40, 0.08);
  }
  .service-photo-card:hover .service-img-wrap img {
    transform: scale(1.04);
  }
}

.service-img-wrap {
  overflow: hidden;
  aspect-ratio: 16 / 10;
  background-color: var(--bg-muted);
}

.service-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 420ms cubic-bezier(0.23, 1, 0.32, 1);
}

.service-card-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 20px 22px 22px;
}

.service-card-body h3 {
  font-size: 1.18rem;
  color: var(--bg-deep);
  margin-bottom: 8px;
}

.service-card-body p {
  font-size: 14px;
  color: var(--text-secondary);
  flex: 1;
  margin-bottom: 14px;
}

.service-link {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--bg-deep);
}

@media (hover: hover) {
  .service-link:hover {
    text-decoration: underline;
  }
}

/* Tabs & Planos (Sóbrios, sem card escuro SaaS) */
.plan-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.plan-tab {
  min-height: 40px;
  padding: 8px 16px;
  font-family: var(--font-sans);
  font-size: 13.5px;
  font-weight: 600;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background-color: #ffffff;
  color: var(--text-secondary);
  cursor: pointer;
  transition: background-color 140ms ease-out, color 140ms ease-out, border-color 140ms ease-out;
}

.plan-tab.is-active {
  background-color: var(--bg-deep);
  border-color: var(--bg-deep);
  color: #ffffff;
}

.plans-strip {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

@media (min-width: 820px) {
  .plans-strip {
    grid-template-columns: repeat(3, 1fr);
  }
}

.plan-col {
  display: flex;
  flex-direction: column;
  padding: 28px 26px;
  background-color: #ffffff;
  border: 1px solid var(--border-hairline);
  border-top: 3px solid var(--border-strong);
  border-radius: var(--radius-md);
  transition: box-shadow 220ms ease-out, border-color 180ms ease-out;
}

.plan-col.is-featured {
  border-color: rgba(0, 71, 65, 0.28);
  border-top: 3px solid var(--bg-deep);
  background-color: #fafcfb;
}

@media (hover: hover) {
  .plan-col:hover {
    border-color: var(--bg-deep);
    box-shadow: 0 12px 26px rgba(0, 45, 40, 0.08);
  }
}

.plan-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
}

.plan-header h3 {
  font-size: 1.35rem;
  color: var(--bg-deep);
}

.plan-sub {
  font-size: 13.5px;
  color: var(--text-secondary);
}

.plan-highlight-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--accent-bronze-hover);
}

.plan-price-line {
  display: flex;
  align-items: baseline;
  gap: 5px;
  padding-bottom: 16px;
  margin-bottom: 16px;
  border-bottom: 1px solid var(--border-hairline);
}

.plan-price-line strong {
  font-size: 1.95rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1;
}

.plan-price-line span {
  font-size: 13.5px;
  color: var(--text-muted);
}

.plan-list {
  list-style: none;
  margin: 0 0 18px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
  flex: 1;
  font-size: 14px;
}

.plan-list li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.plan-list svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--accent-green);
}

.plan-note {
  font-size: 12.5px;
  color: var(--text-muted);
  margin-bottom: 18px;
}

/* Localização + Mapa Real */
.location-grid {
  display: grid;
  gap: 36px;
  align-items: center;
}

@media (min-width: 960px) {
  .location-grid {
    grid-template-columns: 0.95fr 1.05fr;
    gap: 56px;
  }
}

.location-info h2 {
  font-size: clamp(1.7rem, 2.8vw, 2.35rem);
  margin-bottom: 12px;
}

.location-info p {
  color: var(--text-secondary);
  margin-bottom: 22px;
  max-width: 54ch;
}

.location-details {
  margin: 0 0 24px;
  display: grid;
  gap: 14px;
  padding-block: 18px;
  border-top: 1px solid var(--border-hairline);
  border-bottom: 1px solid var(--border-hairline);
}

.location-details dt {
  font-size: 12px;
  color: var(--text-muted);
}

.location-details dd {
  margin: 2px 0 0;
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
}

.map-frame {
  position: relative;
  z-index: 1;
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--border-hairline);
  height: 360px;
}

.map-frame iframe {
  width: 100%;
  height: 100%;
  border: 0;
}
</style>
