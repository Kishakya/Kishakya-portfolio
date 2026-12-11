import { ChevronsLeftRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'

/*
  Before/after portrait: drag to compare the photo with a vision-model style
  "feature map" (edge features + ViT-like patch grid) generated from the same photo.
  Keyboard accessible (native range input); a one-time hint sweep plays on load
  unless the visitor prefers reduced motion.
*/
export function BeforeAfterPortrait() {
  const [pos, setPos] = useState(50)
  const touched = useRef(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const keys = [50, 50, 28, 72, 50] // hold, then sweep left, right, back
    const seg = 650
    let start = 0
    let raf = 0
    const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)
    const tick = (now: number) => {
      if (touched.current) return
      if (!start) start = now
      const t = (now - start) / seg
      const i = Math.floor(t)
      if (i >= keys.length - 1) return setPos(50)
      setPos(keys[i] + (keys[i + 1] - keys[i]) * ease(t - i))
      raf = requestAnimationFrame(tick)
    }
    const delay = setTimeout(() => (raf = requestAnimationFrame(tick)), 900)
    return () => {
      clearTimeout(delay)
      cancelAnimationFrame(raf)
    }
  }, [])

  const { photo } = profile
  const sizes = '(min-width: 1024px) 400px, 80vw'

  return (
    <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgb(20_45_78/0.45)] select-none">
      {/* before: the photo */}
      <picture>
        <source type="image/webp" srcSet={`${photo.webpSmall} 480w, ${photo.webp} 960w`} sizes={sizes} />
        <img
          src={photo.jpg}
          alt={photo.alt}
          width={960}
          height={1200}
          fetchPriority="high"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>

      {/* after: model feature map, revealed to the right of the handle */}
      <img
        src={photo.featureMap}
        srcSet={`${photo.featureMapSmall} 480w, ${photo.featureMap} 960w`}
        sizes={sizes}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
      />

      {/* labels */}
      <span
        className="absolute top-3 left-3 rounded-md bg-white/85 px-2 py-1 font-mono text-[10px] tracking-wide text-[#142D4E] uppercase backdrop-blur-sm transition-opacity"
        style={{ opacity: pos > 18 ? 1 : 0 }}
      >
        Input image
      </span>
      <span
        className="absolute top-3 right-3 rounded-md bg-[#0c1a2e]/80 px-2 py-1 font-mono text-[10px] tracking-wide text-[#7fe0c4] uppercase backdrop-blur-sm transition-opacity"
        style={{ opacity: pos < 82 ? 1 : 0 }}
      >
        What a vision model sees
      </span>

      {/* divider + handle */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -left-px w-0.5 bg-white/90 shadow-[0_0_12px_rgb(0_0_0/0.35)]" />
        <div className="absolute top-1/2 left-0 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-accent text-white shadow-lg transition-transform group-hover:scale-110">
          <ChevronsLeftRight className="size-5" />
        </div>
      </div>

      {/* the actual control: full-size, invisible range input */}
      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={pos}
        onChange={(e) => {
          touched.current = true
          setPos(Number(e.target.value))
        }}
        onPointerDown={() => (touched.current = true)}
        aria-label="Compare the photo with a vision-model feature map"
        aria-valuetext={`${Math.round(pos)}% photo`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        style={{ touchAction: 'pan-y' }}
      />
    </div>
  )
}
