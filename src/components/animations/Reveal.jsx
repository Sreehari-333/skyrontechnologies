import { motion, useReducedMotion } from 'motion/react'
import { easing } from '../../animations/variants'

export default function Reveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
  y = 28,
  amount = 0.2,
  once = true,
}) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <Tag className={className}>{children}</Tag>
  }

  const MotionTag = motion[Tag] || motion.div
  const delaySeconds = delay / 1000

  return (
    <MotionTag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.7, delay: delaySeconds, ease: easing }}
      className={className}
    >
      {children}
    </MotionTag>
  )
}
