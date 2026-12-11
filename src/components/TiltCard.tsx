import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import { useFancyPointer } from '../hooks/usePointerFine'

type Props = {
  children: ReactNode
  className?: string
  /** Project accent colour used for the hover glow. */
  accent?: string
  max?: number
}

/** Slight 3D tilt + moving sheen that follows the mouse. Static on touch / reduced motion. */
export function TiltCard({ children, className = '', accent = 'var(--accent)', max = 6 }: Props) {
  const enabled = useFancyPointer()
  const ref = useRef<HTMLDivElement>(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const srx = useSpring(rx, { stiffness: 220, damping: 20 })
  const sry = useSpring(ry, { stiffness: 220, damping: 20 })
  const sheen = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgba(255,255,255,0.22), transparent 55%)`

  return (
    <div className={`group/tilt relative ${className}`} style={{ perspective: 1000 }}>
      {/* accent glow behind the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-2xl opacity-0 blur-2xl transition-opacity duration-500 group-hover/tilt:opacity-60"
        style={{ background: accent }}
      />
      <motion.div
        ref={ref}
        className="relative"
        style={enabled ? { rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' } : undefined}
        onMouseMove={(e) => {
          if (!enabled) return
          const r = ref.current!.getBoundingClientRect()
          const px = (e.clientX - r.left) / r.width
          const py = (e.clientY - r.top) / r.height
          ry.set((px - 0.5) * 2 * max)
          rx.set(-(py - 0.5) * 2 * max)
          gx.set(px * 100)
          gy.set(py * 100)
        }}
        onMouseLeave={() => {
          rx.set(0)
          ry.set(0)
        }}
      >
        {children}
        {enabled && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
            style={{ background: sheen }}
          />
        )}
      </motion.div>
    </div>
  )
}
