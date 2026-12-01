<template>
  <div ref="pageRef">
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb" data-hero>
          <RouterLink to="/">Início</RouterLink>
          <span>/</span>
          <span>Planos Funerários</span>
        </nav>
        <h1 data-hero>Planos Funerários com Cobertura Nacional</h1>
        <p data-hero>
          Prevenção e tranquilidade para você e sua família em Araucária e Região Metropolitana.
          Sem taxa de adesão, contratação digital protegida pela LGPD e sem carência na migração do
          seu plano atual.
        </p>
      </div>
    </section>

    <section class="section selector-section">
      <div class="container selector-box" data-reveal>
        <div>
          <h2>Encontre o plano adequado</h2>
          <p class="selector-desc">
            Filtre pela cobertura de pessoas ou necessidade de cremação para comparar com clareza.
          </p>
        </div>

        <div class="selector-controls">
          <div class="filter-group">
            <span class="filter-label">Modalidade:</span>
            <div class="chip-row">
              <button
                v-for="opt in groupFilters"
                :key="opt.id"
                type="button"
                class="chip-filter"
                :class="{ 'is-active': selectedGroup === opt.id }"
                @click="selectedGroup = opt.id"
              >
                {{ opt.label }}
              </button>
            </div>
          </div>

          <label class="cremation-toggle">
            <input v-model="onlyCremation" type="checkbox" />
            <span>Mostrar apenas planos com Cremação inclusa</span>
          </label>
        </div>
      </div>

      <div class="container plan-ledger-list" data-stagger>
        <article
          v-for="plan in filteredPlans"
          :id="plan.id"
          :key="plan.id"
          data-stagger-item
          data-card
          class="plan-row"
          :class="{ 'is-featured': plan.featured }"
        >
          <div class="plan-identity">
            <div class="plan-title-wrap">
              <h3>{{ plan.name }}</h3>
              <span v-if="plan.featured" class="plan-badge">Mais completo</span>
            </div>
            <p class="plan-subtitle">{{ plan.subtitle }}</p>
            <div class="plan-price-row">
              <span class="plan-price tabular-nums">{{ plan.priceFormatted }}</span>
              <span class="plan-period">/ mês</span>
            </div>
          </div>

          <dl class="plan-specs">
            <div>
              <dt>Abrangência</dt>
              <dd>{{ plan.coverage }}</dd>
            </div>
            <div>
              <dt>Translado</dt>
              <dd class="tabular-nums">{{ plan.transferKm }} ({{ plan.transferDetail }})</dd>
            </div>
            <div>
              <dt>Cremação</dt>
              <dd>{{ plan.cremation ? 'Inclusa no plano' : 'Opcional / sob consulta' }}</dd>
            </div>
            <div>
              <dt>Carência e Regras</dt>
              <dd>{{ plan.gracePeriod }}. {{ plan.notes }}</dd>
            </div>
          </dl>

          <div class="plan-action">
            <a
              :href="planWaUrl(plan)"
              target="_blank"
              rel="noopener noreferrer"
              class="btn"
              :class="plan.featured ? 'btn-bronze' : 'btn-primary'"
            >
              Solicitar {{ plan.name }}
            </a>
          </div>
        </article>
      </div>
    </section>

    <section class="section section-surface">
      <div class="container included-grid" data-reveal>
        <div class="included-intro">
          <h2>O que nossos planos garantem na despedida</h2>
          <p>
            Caso ocorra o falecimento do titular ou dependente, a Funerária Vale das Araucárias
            assume a organização integral para que a família não tenha preocupações burocráticas.
          </p>
          <a :href="customPlanUrl" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            Personalizar plano com consultor
            <ArrowUpRight :size="15" :stroke-width="1.75" />
          </a>
        </div>

        <ul class="included-list" data-stagger>
          <li v-for="(item, idx) in PLAN_INCLUDED_ITEMS" :key="idx" data-stagger-item>
            <CheckCircle2 :size="18" :stroke-width="1.7" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { ArrowUpRight, CheckCircle2 } from 'lucide-vue-next'
import { useEditorialMotion } from '@/composables/useEditorialMotion'
import { PLANS, PLAN_INCLUDED_ITEMS, buildWhatsAppUrl } from '@/data/siteData'

const pageRef = ref(null)
useEditorialMotion(pageRef)

const selectedGroup = ref('all')
const onlyCremation = ref(false)

const groupFilters = [
  { id: 'all', label: 'Todos os planos' },
  { id: 'individual', label: 'Individual' },
  { id: 'family', label: 'Familiar (8 a 20 pessoas)' },
  { id: 'special', label: 'Casa de Repouso' }
]

const filteredPlans = computed(() => {
  return PLANS.filter((plan) => {
    if (onlyCremation.value && !plan.cremation) return false
    if (selectedGroup.value === 'individual') return plan.id === 'plano-1'
    if (selectedGroup.value === 'family') {
      return ['plano-2', 'plano-3', 'plano-4'].includes(plan.id)
    }
    if (selectedGroup.value === 'special') return plan.id === 'especial'
    return true
  })
})

function planWaUrl(plan) {
  return buildWhatsAppUrl(
    `Olá! Tenho interesse no ${plan.name} (${plan.subtitle} - ${plan.priceFormatted}/mês). Gostaria de mais detalhes sobre a contratação.`
  )
}

const customPlanUrl = buildWhatsAppUrl(
  'Olá! Gostaria de montar um plano funerário personalizado para minha família.'
)
</script>

<style scoped>
.selector-section {
  padding-top: 36px;
}

.selector-box {
  display: grid;
  gap: 20px;
  padding-bottom: 28px;
  margin-bottom: 8px;
  border-bottom: 1px solid var(--border-strong);
}

@media (min-width: 860px) {
  .selector-box {
    grid-template-columns: 0.9fr 1.1fr;
    align-items: end;
  }
}

.selector-box h2 {
  font-size: 1.75rem;
  margin-bottom: 6px;
}

.selector-desc {
  font-size: 14.5px;
  color: var(--text-secondary);
}

.selector-controls {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.filter-label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 8px;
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
  background-color: var(--bg-surface);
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
  color: var(--text-on-deep);
}

.cremation-toggle {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: var(--text-secondary);
  cursor: pointer;
  min-height: 40px;
}

.cremation-toggle input {
  width: 18px;
  height: 18px;
  min-height: 18px;
  accent-color: var(--bg-deep);
}

.plan-row {
  display: grid;
  gap: 24px;
  grid-template-columns: 1fr;
  padding-block: 28px;
  border-bottom: 1px solid var(--border-hairline);
}

@media (min-width: 960px) {
  .plan-row {
    grid-template-columns: 0.9fr 1.5fr auto;
    align-items: center;
    gap: 36px;
    padding-inline: 20px;
  }
}

.plan-row.is-featured {
  background-color: var(--bg-deep);
  color: var(--text-on-deep);
  padding-inline: 20px;
  border-radius: var(--radius-sm);
  border-bottom-color: transparent;
}

.plan-row.is-featured h3,
.plan-row.is-featured .plan-price,
.plan-row.is-featured dd {
  color: var(--text-on-deep);
}

.plan-row.is-featured .plan-subtitle,
.plan-row.is-featured .plan-period,
.plan-row.is-featured dt {
  color: var(--text-on-deep-muted);
}

.plan-title-wrap {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.plan-title-wrap h3 {
  font-size: 1.85rem;
}

.plan-badge {
  font-size: 11.5px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: var(--radius-sm);
  background-color: rgba(150, 118, 73, 0.28);
  color: #f4e4ca;
}

.plan-subtitle {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 12px;
}

.plan-price-row {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.plan-price {
  font-family: var(--font-display);
  font-size: 2.3rem;
  font-weight: 700;
  line-height: 1;
}

.plan-period {
  font-size: 13.5px;
  color: var(--text-muted);
}

.plan-specs {
  margin: 0;
  display: grid;
  gap: 12px 24px;
  grid-template-columns: 1fr;
}

@media (min-width: 640px) {
  .plan-specs {
    grid-template-columns: repeat(2, 1fr);
  }
}

.plan-specs dt {
  font-size: 11.5px;
  color: var(--text-muted);
  margin-bottom: 2px;
}

.plan-specs dd {
  margin: 0;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--text-primary);
}

.plan-action .btn {
  width: 100%;
}

@media (min-width: 960px) {
  .plan-action .btn {
    width: auto;
    white-space: nowrap;
  }
}

/* Included Items */
.included-grid {
  display: grid;
  gap: 36px;
  align-items: start;
}

@media (min-width: 900px) {
  .included-grid {
    grid-template-columns: 0.9fr 1.1fr;
    gap: 56px;
  }
}

.included-intro h2 {
  font-size: clamp(1.85rem, 3.2vw, 2.45rem);
  margin-bottom: 14px;
}

.included-intro p {
  color: var(--text-secondary);
  margin-bottom: 22px;
}

.included-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--border-hairline);
}

.included-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding-block: 13px;
  border-bottom: 1px solid var(--border-hairline);
  font-size: 14.5px;
  color: var(--text-primary);
}

.included-list svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--bg-deep);
}
</style>
