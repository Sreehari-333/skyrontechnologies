import { motion, useReducedMotion } from 'motion/react'
import { staggerContainer } from '../../animations/variants'

export default function StaggerContainer({
  children,
  className = '',
  as: Tag = 'div',
  delayChildren = 0,
  staggerChildren = 0.08,
  amount = 0.2,
}) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <Tag className={className}>{children}</Tag>
  }

  const MotionTag = motion[Tag] || motion.div

  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={staggerContainer({ delayChildren, staggerChildren })}
      className={className}
    >
      {children}
    </MotionTag>
  )
}
