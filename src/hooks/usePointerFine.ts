import { useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

/** True on devices with a precise pointer (mouse/trackpad) and motion allowed. */
export function useFancyPointer() {
  const reduced = useReducedMotion()
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    setFine(mq.matches)
    const on = (e: MediaQueryListEvent) => setFine(e.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return fine && !reduced
}
