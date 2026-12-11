import { motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import { useFancyPointer } from '../hooks/usePointerFine'

type Mode = 'default' | 'link' | 'view'

/*
  A small ring that trails the mouse (the normal cursor stays visible).
  Grows over links/buttons; shows "View" over elements marked data-cursor="view".
  Only on mouse/trackpad devices and when reduced motion is not requested.
*/
export function CursorFollower() {
  const enabled = useFancyPointer()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 450, damping: 38, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 450, damping: 38, mass: 0.6 })
  const [mode, setMode] = useState<Mode>('default')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
    }
    const over = (e: MouseEvent) => {
      const el = e.target as Element | null
      if (el?.closest('[data-cursor="view"]')) setMode('view')
      else if (el?.closest('a, button, input, select, textarea, label, [role="button"]')) setMode('link')
      else setMode('default')
    }
    const leave = () => setVisible(false)
    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mouseover', over, { passive: true })
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  const size = mode === 'view' ? 76 : mode === 'link' ? 44 : 26
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] grid place-items-center rounded-full"
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        backgroundColor: mode === 'view' ? 'var(--accent)' : mode === 'link' ? 'color-mix(in srgb, var(--accent) 12%, transparent)' : 'rgba(0,0,0,0)',
        borderColor: mode === 'view' ? 'var(--accent)' : 'color-mix(in srgb, var(--accent) 70%, transparent)',
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
    >
      <motion.span
        className="absolute inset-0 rounded-full border-[1.5px]"
        style={{ borderColor: 'inherit' }}
      />
      <motion.span
        animate={{ opacity: mode === 'view' ? 1 : 0, scale: mode === 'view' ? 1 : 0.6 }}
        className="font-mono text-[10px] font-medium tracking-wider text-white uppercase dark:text-[#06201a]"
      >
        View
      </motion.span>
    </motion.div>
  )
}
