import { motion, useReducedMotion } from 'motion/react'
import { easing } from '../../animations/variants'

export default function FadeIn({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
  y = 30,
}) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <Tag className={className}>{children}</Tag>
  }

  const MotionTag = motion[Tag] || motion.div

  return (
    <MotionTag
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, delay: delay / 1000, ease: easing }}
      className={className}
    >
      {children}
    </MotionTag>
  )
}
