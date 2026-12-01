<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle cx="18" cy="18" r="16.5" stroke="currentColor" stroke-width="1.25" opacity="0.35" />
    <path
      d="M18 7.5V28.5"
      stroke="currentColor"
      stroke-width="1.4"
      stroke-linecap="round"
    />
    <path
      d="M18 11.5C15 11.5 12.2 10.6 10.5 9.2M18 11.5C21 11.5 23.8 10.6 25.5 9.2"
      stroke="currentColor"
      stroke-width="1.4"
      stroke-linecap="round"
    />
    <path
      d="M18 16C14.3 16 10.8 14.9 8.5 13.2M18 16C21.7 16 25.2 14.9 27.5 13.2"
      stroke="currentColor"
      stroke-width="1.4"
      stroke-linecap="round"
    />
    <path
      d="M18 20.5C15.2 20.5 12.6 19.8 10.8 18.6M18 20.5C20.8 20.5 23.4 19.8 25.2 18.6"
      stroke="currentColor"
      stroke-width="1.4"
      stroke-linecap="round"
    />
  </svg>
</template>

<script setup>
defineProps({
  size: {
    type: [Number, String],
    default: 34
  }
})
</script>
