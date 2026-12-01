<template>
  <a
    :href="whatsappUrl"
    target="_blank"
    rel="noopener noreferrer"
    class="wa-float"
    aria-label="Atendimento 24h pelo WhatsApp (41) 3590-0221"
  >
    <MessageCircle :size="22" :stroke-width="1.9" />
  </a>
</template>

<script setup>
import { MessageCircle } from 'lucide-vue-next'
import { buildWhatsAppUrl } from '@/data/siteData'

const whatsappUrl = buildWhatsAppUrl(
  'Olá! Gostaria de falar com o atendimento 24h da Funerária Vale das Araucárias.'
)
</script>

<style scoped>
.wa-float {
  position: fixed;
  right: 18px;
  bottom: 18px;
  z-index: 40;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: #1f8a5b;
  color: #ffffff;
  box-shadow: 0 6px 18px rgba(0, 50, 35, 0.25);
  user-select: none;
  transition: transform 80ms ease-out, background-color 140ms ease-out;
}

.wa-float:active {
  transform: scale(0.95);
}

@media (hover: hover) {
  .wa-float:hover {
    background-color: #18724b;
  }
}
</style>
