<template>
  <div class="app-shell">
    <a href="#conteudo-principal" class="skip-link">Pular para o conteúdo</a>
    <AppHeader />
    <main id="conteudo-principal">
      <RouterView v-slot="{ Component }">
        <Transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>
    <AppFooter />
    <WhatsAppFloat />
  </div>
</template>

<script setup>
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import WhatsAppFloat from '@/components/WhatsAppFloat.vue'
</script>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}

.skip-link {
  position: absolute;
  left: -9999px;
  top: 0;
  background: var(--bg-deep);
  color: #ffffff;
  padding: 10px 16px;
  z-index: 100;
  font-size: 14px;
  font-weight: 600;
}

.skip-link:focus {
  left: 12px;
  top: 12px;
}

.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 150ms ease-out;
}

.page-fade-enter-from,
.page-fade-leave-to {
  opacity: 0;
}
</style>
