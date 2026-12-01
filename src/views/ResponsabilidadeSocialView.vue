<template>
  <div ref="pageRef">
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb" data-hero>
          <RouterLink to="/">Início</RouterLink>
          <span>/</span>
          <span>Responsabilidade Social</span>
        </nav>
        <h1 data-hero>Inovação no Atendimento e Responsabilidade Social</h1>
        <p data-hero>
          Buscando oferecer o melhor atendimento ao associado, seguimos em constante aperfeiçoamento
          operacional, digital e comunitário.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container social-layout" data-stagger>
        <div class="social-block" data-stagger-item>
          <h2>Eficiência e Contratação Digital (LGPD)</h2>
          <p>
            Para garantir excelência e manter preços competitivos sem abrir mão da qualidade, a
            Luto Vale das Araucárias trabalha continuamente para aprimorar a eficiência da operação.
          </p>
          <p>
            Aqui é possível contratar planos funerários de forma totalmente digital: com a
            <strong>assinatura eletrônica</strong>, o associado garante sua proteção com informações
            resguardadas conforme a <strong>Lei Geral de Proteção de Dados (LGPD)</strong>.
          </p>
          <p>
            Também disponibilizamos canal direto via WhatsApp para solucionar questões
            administrativas e financeiras, permitindo que o associado realize atualizações e
            alterações do conforto de sua casa.
          </p>
        </div>

        <div class="social-block highlight-box" data-stagger-item>
          <h2>Projeto “Abençoando Vidas em Vida”</h2>
          <p>
            A Funerária Vale das Araucárias entende que é agente de mudanças na comunidade em que
            está inserida. A responsabilidade social e a solidariedade fazem parte dos nossos pilares.
          </p>
          <p>
            Idealizamos o projeto <strong>“Abençoando Vidas em Vida”</strong> para apoiar famílias
            em situação de vulnerabilidade social, com foco na implementação da
            <strong>Carreta da Saúde</strong> — estrutura itinerante pensada para reunir
            consultórios médico, odontológico, fisioterapêutico e laboratório de prótese dentária,
            levando atendimentos sobre rodas aos bairros.
          </p>
          <a :href="waContactUrl" target="_blank" rel="noopener noreferrer" class="btn btn-bronze">
            Falar com nossa equipe
            <ArrowUpRight :size="15" :stroke-width="1.75" />
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import { useEditorialMotion } from '@/composables/useEditorialMotion'
import { buildWhatsAppUrl } from '@/data/siteData'

const pageRef = ref(null)
useEditorialMotion(pageRef)

const waContactUrl = buildWhatsAppUrl(
  'Olá! Gostaria de saber mais sobre os projetos sociais e a contratação digital da Vale das Araucárias.'
)
</script>

<style scoped>
.social-layout {
  display: grid;
  gap: 28px;
}

@media (min-width: 900px) {
  .social-layout {
    grid-template-columns: 1fr 1fr;
    gap: 40px;
    align-items: stretch;
  }
}

.social-block {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  padding: 28px;
  box-shadow: var(--shadow-soft);
}

@media (min-width: 768px) {
  .social-block {
    padding: 34px;
  }
}

.social-block h2 {
  font-size: 1.85rem;
  margin-bottom: 16px;
}

.social-block p {
  color: var(--text-secondary);
  margin-bottom: 14px;
}

.highlight-box {
  background-color: var(--bg-deep);
  color: var(--text-on-deep);
  border-color: var(--bg-deep);
}

.highlight-box h2 {
  color: var(--text-on-deep);
}

.highlight-box p {
  color: var(--text-on-deep-muted);
}

.highlight-box .btn {
  margin-top: 8px;
}
</style>
