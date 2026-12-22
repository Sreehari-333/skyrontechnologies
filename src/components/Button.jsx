import { Link } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'

const MotionLink = motion.create(Link)
const MotionAnchor = motion.a
const MotionButton = motion.button

const variants = {
  primary:
    'bg-mint text-forest font-semibold shadow-lg shadow-forest/15 hover:bg-ivory hover:shadow-forest/25',
  secondary:
    'bg-transparent text-ivory ring-1 ring-mint/40 backdrop-blur-sm hover:bg-mint/10 hover:ring-mint/70',
  outline:
    'bg-transparent text-charcoal ring-1 ring-forest/25 hover:bg-forest/5 hover:ring-forest/50 hover:text-forest',
  light:
    'bg-ivory text-forest hover:bg-mint shadow-lg shadow-forest/15',
}

export default function Button({
  to,
  href,
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const reduceMotion = useReducedMotion()
  const classes = `group inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm tracking-wide transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest [&>svg]:transition-transform [&>svg]:duration-300 group-hover:[&>svg]:translate-x-1 group-active:[&>svg]:translate-x-1.5 ${variants[variant]} ${className}`
  const motionProps = reduceMotion
    ? {}
    : {
        whileHover: { y: -2 },
        whileTap: { y: 0, scale: 0.98 },
        transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
      }

  if (to) {
    return (
      <MotionLink to={to} className={classes} {...motionProps} {...props}>
        {children}
      </MotionLink>
    )
  }
  if (href) {
    return (
      <MotionAnchor href={href} className={classes} {...motionProps} {...props}>
        {children}
      </MotionAnchor>
    )
  }
  return (
    <MotionButton type="button" className={classes} {...motionProps} {...props}>
      {children}
    </MotionButton>
  )
}
