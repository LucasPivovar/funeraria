<template>
  <div ref="pageRef">
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb" data-hero>
          <RouterLink to="/">Início</RouterLink>
          <span>/</span>
          <span>Sobre Nós</span>
        </nav>
        <h1 data-hero>Organização Social de Luto Vale das Araucárias</h1>
        <p data-hero>
          Desde 2016 oferecendo assistência funeral humanizada, transparência e amparo completo às
          famílias de Araucária e Região Metropolitana de Curitiba.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container story-layout">
        <div class="story-main" data-reveal>
          <h2>Nossa História</h2>
          <p>
            A história da <strong>Organização Social de Luto Vale das Araucárias</strong> teve início
            em abril de 2016, na Rua Malva, 693, no bairro Campina da Barra, com a venda de planos
            de assistência funeral.
          </p>
          <p>
            Graças à confiança dos moradores de Araucária, nossos serviços se expandiram e passamos
            a oferecer atendimento funeral próprio, consolidando nossa atuação como
            <strong>Funerária Vale das Araucárias</strong>. Após o período na Av. Manoel Ribas,
            2390, hoje atendemos em nossa sede na <strong>{{ SITE_INFO.fullAddress }}</strong>.
          </p>
          <p>
            Sabemos que a perda de um ente querido causa intenso abalo emocional. Por isso, nossos
            agentes funerários especializados dão todo o suporte e assessoria junto ao serviço
            funerário municipal, cemitérios, floriculturas e translados, poupando as famílias de
            preocupações com burocracias.
          </p>
          <div class="story-image-wrap">
            <img
              src="/images/capela-velorio.jpg"
              alt="Ambiente acolhedor de capela para velório"
              class="story-photo"
              loading="lazy"
            />
          </div>
        </div>

        <aside class="story-aside" data-reveal>
          <h3>Atendimento que acolhe</h3>
          <ul class="aside-list">
            <li>
              <Clock :size="18" :stroke-width="1.6" />
              <div>
                <strong>Plantão 24 Horas</strong>
                <span>Suporte contínuo todos os dias da semana, inclusive feriados.</span>
              </div>
            </li>
            <li>
              <Shield :size="18" :stroke-width="1.6" />
              <div>
                <strong>Proteção Financeira</strong>
                <span>Planos individuais, familiares e empresariais sem gastos inesperados.</span>
              </div>
            </li>
            <li>
              <Users :size="18" :stroke-width="1.6" />
              <div>
                <strong>Agentes Especializados</strong>
                <span>Assessoria completa em cartórios, cemitérios e órgãos municipais.</span>
              </div>
            </li>
          </ul>
          <RouterLink to="/planos-funerarios" class="btn btn-primary aside-btn">
            Conhecer Nossos Planos
          </RouterLink>
        </aside>
      </div>
    </section>

    <section class="section section-surface">
      <div class="container" data-reveal>
        <h2 class="values-heading">Missão, Visão e Valores</h2>
        <div class="values-grid" data-stagger>
          <article v-for="val in ABOUT_VALUES" :key="val.title" data-stagger-item class="value-item">
            <h3>{{ val.title }}</h3>
            <p>{{ val.description }}</p>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Clock, Shield, Users } from 'lucide-vue-next'
import { useEditorialMotion } from '@/composables/useEditorialMotion'
import { ABOUT_VALUES, SITE_INFO } from '@/data/siteData'

const pageRef = ref(null)
useEditorialMotion(pageRef)
</script>

<style scoped>
.story-layout {
  display: grid;
  gap: 40px;
  align-items: start;
}

@media (min-width: 900px) {
  .story-layout {
    grid-template-columns: 1.25fr 0.75fr;
    gap: 56px;
  }
}

.story-main h2 {
  font-size: 2.15rem;
  margin-bottom: 18px;
}

.story-main p {
  color: var(--text-secondary);
  margin-bottom: 16px;
}

.story-image-wrap {
  margin-top: 24px;
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--border-hairline);
}

.story-photo {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.story-aside {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  padding: 26px;
  box-shadow: var(--shadow-soft);
}

.story-aside h3 {
  font-size: 1.55rem;
  margin-bottom: 18px;
}

.aside-list {
  list-style: none;
  margin: 0 0 22px;
  padding: 0;
  display: grid;
  gap: 16px;
}

.aside-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.aside-list svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--bg-deep);
}

.aside-list strong {
  display: block;
  font-size: 14.5px;
  margin-bottom: 2px;
}

.aside-list span {
  font-size: 13.5px;
  color: var(--text-secondary);
}

.aside-btn {
  width: 100%;
}

.values-heading {
  font-size: clamp(1.85rem, 3vw, 2.4rem);
  margin-bottom: 28px;
}

.values-grid {
  display: grid;
  gap: 28px;
  grid-template-columns: 1fr;
  border-top: 1px solid var(--border-hairline);
  padding-top: 28px;
}

@media (min-width: 768px) {
  .values-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 40px;
  }
}

.value-item h3 {
  font-size: 1.65rem;
  margin-bottom: 10px;
  color: var(--bg-deep);
}

.value-item p {
  color: var(--text-secondary);
  font-size: 15px;
}
</style>
