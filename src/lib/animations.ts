import type { Variants } from 'framer-motion'

const LUXURY_EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94]

export const ANIMATION_VARIANTS: Record<string, Variants> = {
  fadeUp: {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: LUXURY_EASE },
    },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  },
  stagger: {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12 },
    },
  },
  slideInLeft: {
    hidden: { opacity: 0, x: -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.9, ease: LUXURY_EASE },
    },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.7, ease: LUXURY_EASE },
    },
  },
}

export const GSAP_DEFAULTS = {
  duration: 0.8,
  ease: 'power3.out',
}
