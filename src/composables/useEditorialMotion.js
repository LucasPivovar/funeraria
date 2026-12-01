import { onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * GSAP motion composable: snappy entrance reveals, subtle image parallax,
 * and interactive card hover lift with automatic cleanup on route unmount.
 */
export function useEditorialMotion(rootRef) {
  let ctx = null

  onMounted(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || !rootRef.value) return

    ctx = gsap.context(() => {
      // Hero entrance choreography (no opacity: 0 blank flash on first paint)
      const heroItems = rootRef.value.querySelectorAll('[data-hero]')
      if (heroItems.length) {
        gsap.from(heroItems, {
          y: 12,
          duration: 0.45,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform'
        })
      }

      // Scroll-triggered single elements
      const reveals = rootRef.value.querySelectorAll('[data-reveal]')
      reveals.forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.52,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true
          }
        })
      })

      // Scroll-triggered staggered card/item groups
      const staggerGroups = rootRef.value.querySelectorAll('[data-stagger]')
      staggerGroups.forEach((group) => {
        const children = group.querySelectorAll('[data-stagger-item]')
        if (!children.length) return
        gsap.from(children, {
          y: 24,
          opacity: 0,
          scale: 0.98,
          duration: 0.48,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 92%',
            once: true
          }
        })
      })

      // Interactive GSAP hover lift on [data-card] elements (pointer devices only)
      if (window.matchMedia('(hover: hover)').matches) {
        const cards = rootRef.value.querySelectorAll('[data-card]')
        cards.forEach((card) => {
          card.addEventListener('mouseenter', () => {
            gsap.to(card, {
              y: -5,
              duration: 0.22,
              ease: 'power2.out',
              overwrite: 'auto'
            })
          })
          card.addEventListener('mouseleave', () => {
            gsap.to(card, {
              y: 0,
              duration: 0.26,
              ease: 'power2.out',
              overwrite: 'auto'
            })
          })
        })
      }
    }, rootRef.value)
  })

  onUnmounted(() => {
    if (ctx) ctx.revert()
  })
}
