<template>
  <header class="site-header">
    <div class="top-bar">
      <div class="container top-bar-inner">
        <div class="top-bar-left">
          <a :href="SITE_INFO.mapsUrl" target="_blank" rel="noopener noreferrer" class="top-item">
            <MapPin :size="14" :stroke-width="1.7" />
            <span>{{ SITE_INFO.address }} — {{ SITE_INFO.neighborhood }}, {{ SITE_INFO.cityState }}</span>
          </a>
        </div>
        <div class="top-bar-right">
          <RouterLink to="/produtos" class="top-item hide-mobile">
            <Flower2 :size="14" :stroke-width="1.7" />
            <span>Coroas e Arranjos</span>
          </RouterLink>
          <a :href="SITE_INFO.phoneHref" class="top-item top-urgent tabular-nums">
            <Phone :size="14" :stroke-width="1.8" />
            <span>Plantão 24h: {{ SITE_INFO.phoneDisplay }}</span>
          </a>
        </div>
      </div>
    </div>

    <div class="nav-bar">
      <div class="container nav-inner">
        <RouterLink to="/" class="brand" @click="mobileOpen = false">
          <img
            src="/images/logo.png"
            alt="Funerária Vale das Araucárias"
            class="brand-logo"
            width="168"
            height="51"
          />
        </RouterLink>

        <nav class="desktop-nav" aria-label="Navegação principal">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="nav-link"
            active-class="is-active"
          >
            {{ item.label }}
          </RouterLink>
        </nav>

        <div class="nav-cta">
          <a
            :href="whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary btn-sm"
          >
            <PhoneCall :size="15" :stroke-width="1.8" />
            <span>Atendimento 24h</span>
          </a>

          <button
            type="button"
            class="menu-toggle"
            :aria-expanded="mobileOpen"
            aria-label="Abrir menu de navegação"
            @click="mobileOpen = !mobileOpen"
          >
            <X v-if="mobileOpen" :size="22" :stroke-width="1.75" />
            <Menu v-else :size="22" :stroke-width="1.75" />
          </button>
        </div>
      </div>
    </div>

    <div v-if="mobileOpen" class="mobile-drawer">
      <nav class="container mobile-nav" aria-label="Navegação móvel">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="mobile-link"
          active-class="is-active"
          @click="mobileOpen = false"
        >
          {{ item.label }}
        </RouterLink>
        <div class="mobile-actions">
          <a :href="SITE_INFO.phoneHref" class="btn btn-outline">
            <Phone :size="16" :stroke-width="1.7" />
            <span class="tabular-nums">{{ SITE_INFO.phoneDisplay }}</span>
          </a>
          <a
            :href="whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            Falar no WhatsApp 24h
          </a>
        </div>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Flower2, MapPin, Menu, Phone, PhoneCall, X } from 'lucide-vue-next'
import { SITE_INFO, buildWhatsAppUrl } from '@/data/siteData'

const mobileOpen = ref(false)
const route = useRoute()

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false
  }
)

const navItems = [
  { label: 'Início', to: '/' },
  { label: 'Sobre Nós', to: '/sobre-nos' },
  { label: 'Planos Funerários', to: '/planos-funerarios' },
  { label: 'Serviços', to: '/servicos' },
  { label: 'Produtos', to: '/produtos' },
  { label: 'Social', to: '/responsabilidade-social' },
  { label: 'Contato', to: '/contato' }
]

const whatsappUrl = buildWhatsAppUrl(
  'Olá! Preciso de atendimento 24h da Funerária Vale das Araucárias.'
)
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 1000;
  isolation: isolate;
  background-color: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--border-hairline);
  box-shadow: 0 2px 10px rgba(0, 40, 36, 0.05);
}

.top-bar {
  background-color: var(--bg-deep);
  color: var(--text-on-deep-muted);
  font-size: 13px;
  padding-block: 8px;
}

.top-bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.top-bar-left,
.top-bar-right {
  display: flex;
  align-items: center;
  gap: 20px;
  min-width: 0;
}

.top-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 140ms ease-out;
}

.top-urgent {
  color: #ffffff;
  font-weight: 600;
}

@media (hover: hover) {
  .top-item:hover {
    color: #ffffff;
  }
}

.nav-bar {
  padding-block: 12px;
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.brand {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

.brand-logo {
  height: 44px;
  width: auto;
  object-fit: contain;
}

@media (min-width: 768px) {
  .brand-logo {
    height: 48px;
  }
}

.desktop-nav {
  display: none;
  align-items: center;
  gap: 4px;
}

.nav-link {
  padding: 8px 12px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
  border-radius: var(--radius-sm);
  transition: color 140ms ease-out, background-color 140ms ease-out;
}

.nav-link.is-active {
  color: var(--bg-deep);
  font-weight: 600;
  background-color: var(--bg-muted);
}

@media (hover: hover) {
  .nav-link:hover {
    color: var(--bg-deep);
    background-color: rgba(19, 37, 30, 0.05);
  }
}

.nav-cta {
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-sm {
  min-height: 40px;
  padding: 8px 16px;
  font-size: 13.5px;
}

.menu-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  background-color: #ffffff;
  color: var(--text-primary);
  cursor: pointer;
}

.mobile-drawer {
  border-top: 1px solid var(--border-hairline);
  background-color: #ffffff;
  padding-block: 16px 24px;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mobile-link {
  padding: 12px;
  border-radius: var(--radius-sm);
  font-size: 15px;
  font-weight: 500;
  color: var(--text-secondary);
}

.mobile-link.is-active {
  background-color: var(--bg-muted);
  color: var(--bg-deep);
  font-weight: 600;
}

.mobile-actions {
  display: grid;
  gap: 10px;
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--border-hairline);
}

.hide-mobile {
  display: none;
}

@media (min-width: 768px) {
  .hide-mobile {
    display: inline-flex;
  }
}

@media (min-width: 1080px) {
  .desktop-nav {
    display: flex;
  }
  .menu-toggle,
  .mobile-drawer {
    display: none;
  }
}

@media (max-width: 560px) {
  .nav-cta .btn-sm {
    display: none;
  }
  .top-bar-left {
    display: none;
  }
  .top-bar-inner {
    justify-content: center;
  }
}
</style>
