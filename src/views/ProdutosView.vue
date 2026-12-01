<template>
  <div ref="pageRef">
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb" data-hero>
          <RouterLink to="/">Início</RouterLink>
          <span>/</span>
          <span>Produtos</span>
        </nav>
        <h1 data-hero>Produtos Funerários e Homenagens</h1>
        <p data-hero>
          Qualidade e acabamento cuidadoso em urnas, coroas de flores naturais e artificiais,
          ornamentação, vestuário e lápides.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="filter-bar" data-reveal>
          <div class="chip-row" role="tablist" aria-label="Filtrar produtos por tipo">
            <button
              v-for="type in types"
              :key="type"
              type="button"
              role="tab"
              :aria-selected="activeType === type"
              class="chip-filter"
              :class="{ 'is-active': activeType === type }"
              @click="activeType = type"
            >
              {{ type }}
            </button>
          </div>
          <span class="result-count tabular-nums">
            {{ filteredProducts.length }} itens no catálogo
          </span>
        </div>

        <div class="products-ledger" data-stagger>
          <article
            v-for="product in filteredProducts"
            :key="product.slug"
            data-stagger-item
            data-card
            class="product-row"
          >
            <div class="product-body">
              <span class="product-type">{{ product.type }}</span>
              <h2>{{ product.title }}</h2>
              <p>{{ product.summary }}</p>
            </div>
            <a
              :href="productWaUrl(product)"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-outline row-btn"
            >
              Consultar disponibilidade
            </a>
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
import { PRODUCTS, buildWhatsAppUrl } from '@/data/siteData'

const pageRef = ref(null)
useEditorialMotion(pageRef)

const activeType = ref('Todos')
const types = ['Todos', 'Naturais e Artificiais', 'Cerimonial', 'Vestuário', 'Memorial']

const filteredProducts = computed(() => {
  if (activeType.value === 'Todos') return PRODUCTS
  return PRODUCTS.filter((p) => p.type === activeType.value)
})

function productWaUrl(product) {
  return buildWhatsAppUrl(
    `Olá! Gostaria de consultar opções e valores para ${product.title} na Funerária Vale das Araucárias.`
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
  margin-bottom: 24px;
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

.result-count {
  font-size: 13px;
  color: var(--text-muted);
}

.products-ledger {
  display: grid;
  grid-template-columns: 1fr;
  border-top: 1px solid var(--border-strong);
}

@media (min-width: 768px) {
  .products-ledger {
    grid-template-columns: repeat(2, 1fr);
  }
}

.product-row {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  padding: 28px 0;
  border-bottom: 1px solid var(--border-hairline);
}

@media (min-width: 768px) {
  .product-row {
    padding: 30px 28px;
  }
  .product-row:nth-child(odd) {
    padding-left: 0;
    border-right: 1px solid var(--border-hairline);
  }
  .product-row:nth-child(even) {
    padding-right: 0;
  }
}

.product-type {
  display: inline-block;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--accent-bronze-hover);
  margin-bottom: 6px;
}

.product-row h2 {
  font-size: 1.7rem;
  margin-bottom: 8px;
}

.product-row p {
  color: var(--text-secondary);
  font-size: 15px;
}

.row-btn {
  align-self: flex-start;
}
</style>
