<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand-col">
        <RouterLink to="/" class="footer-brand">
          <img
            src="/images/logo.png"
            alt="Funerária Vale das Araucárias"
            class="footer-logo"
            width="190"
            height="58"
          />
        </RouterLink>
        <p class="footer-desc">
          Desde abril de 2016 em Araucária, oferecendo assistência funeral humanizada,
          transparência contratual e planos familiares com cobertura nacional.
        </p>
        <div class="social-row">
          <a
            :href="SITE_INFO.facebookUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="social-link"
          >
            Facebook
          </a>
          <a
            :href="SITE_INFO.instagramUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="social-link"
          >
            Instagram
          </a>
        </div>
      </div>

      <div class="footer-col">
        <h3 class="footer-heading">Institucional</h3>
        <ul class="footer-list">
          <li><RouterLink to="/sobre-nos">Sobre Nós</RouterLink></li>
          <li><RouterLink to="/servicos">Serviços Funerários</RouterLink></li>
          <li><RouterLink to="/produtos">Produtos</RouterLink></li>
          <li><RouterLink to="/responsabilidade-social">Responsabilidade Social</RouterLink></li>
          <li><RouterLink to="/contato">Contato</RouterLink></li>
        </ul>
      </div>

      <div class="footer-col">
        <h3 class="footer-heading">Planos Funerários</h3>
        <ul class="footer-list">
          <li v-for="plan in PLANS" :key="plan.id">
            <RouterLink :to="`/planos-funerarios#${plan.id}`">
              {{ plan.name }} — {{ plan.subtitle }}
            </RouterLink>
          </li>
        </ul>
      </div>

      <div class="footer-col">
        <h3 class="footer-heading">Plantão 24 Horas</h3>
        <ul class="footer-contact-list">
          <li>
            <Phone :size="15" :stroke-width="1.7" />
            <a :href="SITE_INFO.phoneHref" class="tabular-nums">{{ SITE_INFO.phoneDisplay }}</a>
          </li>
          <li>
            <Mail :size="15" :stroke-width="1.7" />
            <a :href="`mailto:${SITE_INFO.email}`">{{ SITE_INFO.email }}</a>
          </li>
          <li>
            <MapPin :size="15" :stroke-width="1.7" />
            <a :href="SITE_INFO.mapsUrl" target="_blank" rel="noopener noreferrer">
              {{ SITE_INFO.fullAddress }}
            </a>
          </li>
          <li>
            <Clock :size="15" :stroke-width="1.7" />
            <span>{{ SITE_INFO.serviceHours }}</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="container footer-bottom">
      <p>© {{ currentYear }} Funerária Vale das Araucárias. Todos os direitos reservados.</p>
      <p>Araucária e Região Metropolitana de Curitiba — Paraná</p>
    </div>
  </footer>
</template>

<script setup>
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-vue-next'
import { PLANS, SITE_INFO } from '@/data/siteData'

const currentYear = new Date().getFullYear()
</script>

<style scoped>
.site-footer {
  background-color: var(--bg-surface);
  color: var(--text-primary);
  border-top: 1px solid var(--border-hairline);
  padding-top: 56px;
  padding-bottom: 84px;
}

@media (min-width: 768px) {
  .site-footer {
    padding-bottom: 36px;
  }
  .footer-bottom {
    padding-right: 68px;
  }
}

.footer-grid {
  display: grid;
  gap: 36px;
  grid-template-columns: 1fr;
  padding-bottom: 40px;
  border-bottom: 1px solid var(--border-hairline);
}

@media (min-width: 640px) {
  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .footer-grid {
    grid-template-columns: 1.5fr 0.9fr 1fr 1.2fr;
  }
}

.footer-brand {
  display: inline-block;
  margin-bottom: 16px;
}

.footer-logo {
  height: 52px;
  width: auto;
  object-fit: contain;
}

.footer-desc {
  font-size: 14px;
  line-height: 1.65;
  color: var(--text-secondary);
  max-width: 38ch;
  margin-bottom: 18px;
}

.social-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.social-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background-color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  color: var(--bg-deep);
  transition: background-color 140ms ease-out;
}

@media (hover: hover) {
  .social-link:hover {
    background-color: var(--bg-muted);
  }
}

.footer-heading {
  font-size: 14px;
  font-weight: 700;
  color: var(--bg-deep);
  margin-bottom: 14px;
}

.footer-list,
.footer-contact-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 14px;
  color: var(--text-secondary);
}

.footer-contact-list li {
  display: flex;
  align-items: flex-start;
  gap: 9px;
}

.footer-contact-list svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--bg-deep);
}

@media (hover: hover) {
  .footer-list a:hover,
  .footer-contact-list a:hover {
    color: var(--bg-deep);
    text-decoration: underline;
  }
}

.footer-bottom {
  padding-top: 22px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  color: var(--text-muted);
}

@media (min-width: 768px) {
  .footer-bottom {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
