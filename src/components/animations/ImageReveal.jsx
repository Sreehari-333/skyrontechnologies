import { motion, useReducedMotion } from 'motion/react'
import { imageReveal } from '../../animations/variants'

export default function ImageReveal({ children, className = '', amount = 0.3 }) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={imageReveal}
      className={className}
    >
      {children}
    </motion.div>
  )
}
