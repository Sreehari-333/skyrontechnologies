import { motion, useReducedMotion } from 'motion/react'
import { staggerItem } from '../../animations/variants'

export default function StaggerItem({ children, className = '', as: Tag = 'div' }) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <Tag className={className}>{children}</Tag>
  }

  const MotionTag = motion[Tag] || motion.div

  return (
    <MotionTag variants={staggerItem} className={className}>
      {children}
    </MotionTag>
  )
}
