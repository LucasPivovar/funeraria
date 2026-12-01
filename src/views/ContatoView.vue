<template>
  <div ref="pageRef">
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb" data-hero>
          <RouterLink to="/">Início</RouterLink>
          <span>/</span>
          <span>Contato</span>
        </nav>
        <h1 data-hero>Fale Conosco — Plantão 24 Horas</h1>
        <p data-hero>
          Nossa equipe está disponível 24 horas por dia pelo telefone, WhatsApp ou presencialmente
          em nossa sede no bairro Tindiquera, Araucária - PR.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container contact-grid">
        <div class="contact-details" data-reveal>
          <h2>Canais Diretos de Atendimento</h2>
          <ul class="contact-list">
            <li>
              <Phone :size="20" :stroke-width="1.6" />
              <div>
                <span class="detail-label">Telefone e WhatsApp 24h</span>
                <a :href="SITE_INFO.phoneHref" class="detail-value tabular-nums">
                  {{ SITE_INFO.phoneDisplay }}
                </a>
              </div>
            </li>
            <li>
              <Mail :size="20" :stroke-width="1.6" />
              <div>
                <span class="detail-label">E-mail</span>
                <a :href="`mailto:${SITE_INFO.email}`" class="detail-value detail-break">
                  {{ SITE_INFO.email }}
                </a>
              </div>
            </li>
            <li>
              <MapPin :size="20" :stroke-width="1.6" />
              <div>
                <span class="detail-label">Endereço</span>
                <a
                  :href="SITE_INFO.mapsUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="detail-value"
                >
                  {{ SITE_INFO.fullAddress }}
                </a>
              </div>
            </li>
            <li>
              <Clock :size="20" :stroke-width="1.6" />
              <div>
                <span class="detail-label">Horário</span>
                <span class="detail-value">{{ SITE_INFO.serviceHours }}</span>
              </div>
            </li>
          </ul>

          <div class="social-box">
            <h3>Redes Sociais Oficiais</h3>
            <div class="social-links">
              <a
                :href="SITE_INFO.facebookUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-outline"
              >
                Facebook
                <ArrowUpRight :size="15" :stroke-width="1.75" />
              </a>
              <a
                :href="SITE_INFO.instagramUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-outline"
              >
                Instagram
                <ArrowUpRight :size="15" :stroke-width="1.75" />
              </a>
            </div>
          </div>
        </div>

        <form class="contact-form" data-reveal @submit.prevent="handleSubmit">
          <h2>Envie uma Mensagem</h2>
          <p class="form-sub">
            Preencha os dados abaixo para iniciar seu atendimento diretamente pelo WhatsApp ou
            e-mail.
          </p>

          <div class="field">
            <label for="nome">Nome completo</label>
            <input
              id="nome"
              v-model.trim="form.name"
              type="text"
              required
              autocomplete="name"
              placeholder="Seu nome"
            />
          </div>

          <div class="field">
            <label for="email">E-mail</label>
            <input
              id="email"
              v-model.trim="form.email"
              type="email"
              required
              autocomplete="email"
              placeholder="voce@exemplo.com"
            />
          </div>

          <div class="field">
            <label for="assunto">Assunto</label>
            <select id="assunto" v-model="form.subject">
              <option value="Atendimento 24h / Urgência">Atendimento 24h / Urgência</option>
              <option value="Planos Funerários">Planos Funerários</option>
              <option value="Migração de Plano sem Carência">
                Migração de Plano sem Carência
              </option>
              <option value="Serviços e Produtos">Serviços e Produtos</option>
              <option value="Outros assuntos">Outros assuntos</option>
            </select>
          </div>

          <div class="field">
            <label for="mensagem">Mensagem</label>
            <textarea
              id="mensagem"
              v-model.trim="form.message"
              rows="4"
              required
              placeholder="Como podemos ajudar você e sua família?"
            ></textarea>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn-primary">
              Enviar via WhatsApp
              <ArrowUpRight :size="16" :stroke-width="1.75" />
            </button>
            <a :href="mailtoHref" class="btn btn-outline">Enviar por E-mail</a>
          </div>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-vue-next'
import { useEditorialMotion } from '@/composables/useEditorialMotion'
import { SITE_INFO, buildWhatsAppUrl } from '@/data/siteData'

const pageRef = ref(null)
useEditorialMotion(pageRef)

const form = reactive({
  name: '',
  email: '',
  subject: 'Planos Funerários',
  message: ''
})

const mailtoHref = computed(() => {
  const subject = encodeURIComponent(`[Site] ${form.subject} — ${form.name || 'Contato'}`)
  const body = encodeURIComponent(
    `Nome: ${form.name}\nE-mail: ${form.email}\nAssunto: ${form.subject}\n\n${form.message}`
  )
  return `mailto:${SITE_INFO.email}?subject=${subject}&body=${body}`
})

function handleSubmit() {
  const msg = `Olá! Meu nome é ${form.name} (${form.email}).\nAssunto: ${form.subject}\n\n${form.message}`
  window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer')
}
</script>

<style scoped>
.contact-grid {
  display: grid;
  gap: 36px;
  align-items: start;
}

@media (min-width: 900px) {
  .contact-grid {
    grid-template-columns: 0.95fr 1.05fr;
    gap: 56px;
  }
}

.contact-details h2 {
  font-size: 1.85rem;
  margin-bottom: 20px;
}

.contact-list {
  list-style: none;
  margin: 0 0 32px;
  padding: 0;
  border-top: 1px solid var(--border-hairline);
}

.contact-list li {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding-block: 16px;
  border-bottom: 1px solid var(--border-hairline);
}

.contact-list svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--bg-deep);
}

.detail-label {
  display: block;
  font-size: 12px;
  color: var(--text-muted);
  margin-bottom: 2px;
}

.detail-value {
  font-size: 15.5px;
  font-weight: 600;
  color: var(--text-primary);
}

.detail-break {
  font-size: clamp(13px, 3.5vw, 15.5px);
  overflow-wrap: anywhere;
}

@media (hover: hover) {
  a.detail-value:hover {
    text-decoration: underline;
  }
}

.social-box h3 {
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 12px;
}

.social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.contact-form {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  padding: 24px;
  box-shadow: var(--shadow-soft);
}

@media (min-width: 768px) {
  .contact-form {
    padding: 30px;
  }
}

.contact-form h2 {
  font-size: 1.85rem;
  margin-bottom: 6px;
}

.form-sub {
  font-size: 14.5px;
  color: var(--text-secondary);
  margin-bottom: 22px;
}

.field {
  margin-bottom: 16px;
}

.field label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.form-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 8px;
}
</style>
