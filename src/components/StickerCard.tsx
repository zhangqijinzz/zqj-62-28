import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import type { Transition, MotionProps } from 'framer-motion'
import Tape from './Tape'

export type TapeColor = 'yellow' | 'pink' | 'teal' | 'orange'

export interface TapeConfig {
  color?: TapeColor
  rotate?: number
  width?: number
  className?: string
}

export type AnimationType = 'fadeUp' | 'springRotate' | 'scale' | 'none'
export type RotateMode = 'fixed' | 'auto' | 'none'

export interface StickerCardProps {
  children: ReactNode
  className?: string
  bgColor?: string
  padding?: string
  index?: number
  rotateMode?: RotateMode
  rotate?: number
  rotateRange?: number
  animationType?: AnimationType
  delay?: number
  initialY?: number
  springStiffness?: number
  hoverEffect?: boolean
  hoverY?: number
  hoverShadow?: string
  whileInView?: boolean
  tapes?: TapeConfig[]
  motionProps?: Omit<MotionProps, 'children' | 'initial' | 'animate' | 'exit' | 'whileHover' | 'whileTap'>
}

const defaultTapes: TapeConfig[] = [
  { color: 'yellow', rotate: -4, width: 60, className: 'top-0 left-4' },
]

const autoRotate = (index: number, range: number = 2): number => {
  return (index % 3 - 1) * range
}

export default function StickerCard({
  children,
  className = '',
  bgColor = 'bg-white',
  padding = '',
  index = 0,
  rotateMode = 'auto',
  rotate = 0,
  rotateRange = 2,
  animationType = 'fadeUp',
  delay = 0,
  initialY = 30,
  springStiffness = 100,
  hoverEffect = true,
  hoverY = -4,
  hoverShadow = '8px 8px 0 #1A1A1A',
  whileInView = false,
  tapes,
  motionProps,
}: StickerCardProps) {
  const actualRotate = rotateMode === 'auto' 
    ? autoRotate(index, rotateRange) 
    : rotateMode === 'fixed' 
      ? rotate 
      : 0

  const getInitial = () => {
    switch (animationType) {
      case 'springRotate':
        return { opacity: 0, y: 50, rotate: actualRotate - 10 }
      case 'scale':
        return { opacity: 0, scale: 0.8 }
      case 'fadeUp':
        return { opacity: 0, y: initialY }
      case 'none':
      default:
        return {}
    }
  }

  const getAnimate = () => {
    switch (animationType) {
      case 'springRotate':
        return { opacity: 1, y: 0, rotate: actualRotate }
      case 'scale':
        return { opacity: 1, scale: 1 }
      case 'fadeUp':
        return { opacity: 1, y: 0 }
      case 'none':
      default:
        return {}
    }
  }

  const getTransition = (): Transition => {
    const base = { delay }
    switch (animationType) {
      case 'springRotate':
        return { ...base, type: 'spring', stiffness: springStiffness }
      case 'scale':
        return { ...base, type: 'spring' }
      case 'fadeUp':
      default:
        return base
    }
  }

  const getWhileHover = () => {
    if (!hoverEffect) return undefined
    return {
      rotate: 0,
      y: hoverY,
      boxShadow: hoverShadow,
      transition: { type: 'spring', stiffness: 300 },
    }
  }

  const tapeList = tapes ?? defaultTapes
  const hasTapes = tapeList.length > 0

  const renderTapes = () => {
    if (!hasTapes) return null
    return tapeList.map((tape, i) => (
      <Tape
        key={i}
        color={tape.color}
        rotate={tape.rotate}
        width={tape.width}
        className={tape.className}
      />
    ))
  }

  const animationProps = whileInView
    ? {
        initial: getInitial(),
        whileInView: getAnimate(),
        viewport: { once: true } as const,
      }
    : {
        initial: getInitial(),
        animate: getAnimate(),
      }

  return (
    <motion.div
      className={`relative ${bgColor} sticker-border ${padding} ${className}`}
      style={{ transform: rotateMode !== 'none' ? `rotate(${actualRotate}deg)` : undefined }}
      {...animationProps}
      transition={getTransition()}
      whileHover={getWhileHover()}
      {...motionProps}
    >
      {renderTapes()}
      {hasTapes ? <div className="pt-4">{children}</div> : children}
    </motion.div>
  )
}
