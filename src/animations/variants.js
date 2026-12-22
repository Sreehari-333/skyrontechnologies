export const easing = [0.22, 1, 0.36, 1]

export const durations = {
  micro: 0.18,
  card: 0.3,
  reveal: 0.7,
  hero: 0.9,
  page: 0.4,
}

export const fadeUp = (delay = 0, y = 28) => ({
  hidden: {
    opacity: 0,
    y,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.reveal,
      delay,
      ease: easing,
    },
  },
})

export const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: durations.reveal,
      delay,
      ease: easing,
    },
  },
})

export const staggerContainer = ({ delayChildren = 0, staggerChildren = 0.08 } = {}) => ({
  hidden: {},
  visible: {
    transition: {
      delayChildren,
      staggerChildren,
    },
  },
})

export const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.reveal,
      ease: easing,
    },
  },
}

export const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.page,
      ease: easing,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: durations.page * 0.75,
      ease: easing,
    },
  },
}

export const imageReveal = {
  hidden: {
    opacity: 0,
    scale: 1.04,
    clipPath: 'inset(8% 8% 8% 8%)',
  },
  visible: {
    opacity: 1,
    scale: 1,
    clipPath: 'inset(0% 0% 0% 0%)',
    transition: {
      duration: 0.85,
      ease: easing,
    },
  },
}
