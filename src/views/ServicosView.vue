<template>
  <div ref="pageRef">
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb" data-hero>
          <RouterLink to="/">Início</RouterLink>
          <span>/</span>
          <span>Serviços</span>
        </nav>
        <h1 data-hero>Serviços Funerários em Araucária e Região</h1>
        <p data-hero>
          Nosso compromisso é oferecer assistência completa com discrição, respeito às crenças da
          família e acompanhamento integral em todas as etapas.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="filter-bar" data-reveal>
          <div class="chip-row" role="tablist" aria-label="Filtrar serviços por categoria">
            <button
              v-for="cat in categories"
              :key="cat"
              type="button"
              role="tab"
              :aria-selected="activeCategory === cat"
              class="chip-filter"
              :class="{ 'is-active': activeCategory === cat }"
              @click="activeCategory = cat"
            >
              {{ cat }}
            </button>
          </div>
          <span class="result-count tabular-nums">
            {{ filteredServices.length }} serviços disponíveis
          </span>
        </div>

        <div class="services-grid" data-stagger>
          <article
            v-for="service in filteredServices"
            :key="service.slug"
            data-stagger-item
            data-card
            class="service-card"
          >
            <div class="service-img-wrap">
              <img :src="service.image" :alt="service.title" loading="lazy" />
            </div>
            <div class="service-body">
              <span class="service-cat">{{ service.category }}</span>
              <h2>{{ service.title }}</h2>
              <p>{{ service.summary }}</p>
              <a
                :href="serviceWaUrl(service)"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-outline"
              >
                Solicitar orientação
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import { useEditorialMotion } from '@/composables/useEditorialMotion'
import { SERVICES, buildWhatsAppUrl } from '@/data/siteData'

const pageRef = ref(null)
useEditorialMotion(pageRef)

const activeCategory = ref('Todos')
const categories = ['Todos', 'Despedida', 'Logística', 'Estrutura', 'Homenagem', 'Assessoria', 'Preparação']

const filteredServices = computed(() => {
  if (activeCategory.value === 'Todos') return SERVICES
  return SERVICES.filter((s) => s.category === activeCategory.value)
})

function serviceWaUrl(service) {
  return buildWhatsAppUrl(
    `Olá! Gostaria de orientações sobre o serviço de ${service.title} da Funerária Vale das Araucárias.`
  )
}
</script>

<style scoped>
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 28px;
}

.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip-filter {
  min-height: 40px;
  padding: 8px 14px;
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 500;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background-color: #ffffff;
  color: var(--text-secondary);
  cursor: pointer;
  transition: background-color 140ms ease-out, color 140ms ease-out, border-color 140ms ease-out,
    transform 60ms ease-out;
}

.chip-filter:active {
  transform: scale(0.97);
}

.chip-filter.is-active {
  background-color: var(--bg-deep);
  border-color: var(--bg-deep);
  color: #ffffff;
}

.result-count {
  font-size: 13px;
  color: var(--text-muted);
}

.services-grid {
  display: grid;
  gap: 24px;
  grid-template-columns: 1fr;
}

@media (min-width: 640px) {
  .services-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .services-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.service-card {
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: box-shadow 220ms ease-out, border-color 180ms ease-out;
}

@media (hover: hover) {
  .service-card:hover {
    border-color: var(--border-strong);
    box-shadow: 0 14px 30px rgba(0, 45, 40, 0.1);
  }
  .service-card:hover .service-img-wrap img {
    transform: scale(1.05);
  }
}

.service-img-wrap {
  overflow: hidden;
  aspect-ratio: 4 / 3;
  background-color: var(--bg-muted);
}

.service-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 450ms cubic-bezier(0.23, 1, 0.32, 1);
}

.service-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 20px 22px 24px;
}

.service-cat {
  font-size: 12px;
  font-weight: 600;
  color: var(--accent-green);
  margin-bottom: 6px;
}

.service-body h2 {
  font-size: 1.25rem;
  color: var(--bg-deep);
  margin-bottom: 8px;
}

.service-body p {
  font-size: 14px;
  color: var(--text-secondary);
  flex: 1;
  margin-bottom: 18px;
}
</style>
