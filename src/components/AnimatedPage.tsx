import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import type { Variants, Transition } from 'framer-motion'

export interface AnimatedPageProps {
  children: ReactNode
  className?: string
  initialY?: number
  animateY?: number
  exitY?: number
  duration?: number
  ease?: string | number[]
  delay?: number
  disableExit?: boolean
}

const defaultTransition: Transition = {
  duration: 0.4,
  ease: 'easeOut',
}

export default function AnimatedPage({
  children,
  className = '',
  initialY = 20,
  animateY = 0,
  exitY = -20,
  duration = 0.4,
  ease = 'easeOut',
  delay = 0,
  disableExit = false,
}: AnimatedPageProps) {
  const transition: Transition = {
    ...defaultTransition,
    duration,
    ease,
    delay,
  }

  const variants: Variants = {
    initial: { opacity: 0, y: initialY },
    animate: { opacity: 1, y: animateY },
    ...(disableExit ? {} : { exit: { opacity: 0, y: exitY } }),
  }

  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit={disableExit ? undefined : 'exit'}
      variants={variants}
      transition={transition}
      className={`max-w-6xl mx-auto px-4 py-8 ${className}`}
    >
      {children}
    </motion.div>
  )
}
