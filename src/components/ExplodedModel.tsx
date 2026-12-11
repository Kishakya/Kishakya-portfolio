import { motion, type Variants } from 'motion/react'

/*
  "Exploded view" of an AI model: five translucent layers stacked in 3D
  (input data → features → hidden layers → attention → output head).
  Collapsed until scrolled into view, then the layers separate; hovering spreads them further.
  Original illustration in the site palette (no external imagery).
*/

const JADE = '#34c8a0'
const JADE_SOFT = 'rgba(52,200,160,0.55)'
const LAV = '#d8c9ee'
const BLUSH = '#f5e6ec'

function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

function InputLayer() {
  const r = seeded(11)
  return (
    <g>
      {Array.from({ length: 10 }, (_, y) =>
        Array.from({ length: 10 }, (_, x) => {
          const v = r()
          return <rect key={`${x}-${y}`} x={22 + x * 16} y={22 + y * 16} width="12" height="12" rx="2" fill={v > 0.72 ? JADE : '#e8f1ee'} fillOpacity={v > 0.72 ? 0.85 : 0.08 + v * 0.18} />
        }),
      )}
    </g>
  )
}

function FeatureLayer() {
  return (
    <g fill="none" stroke={JADE_SOFT} strokeWidth="1.6" strokeLinecap="round">
      {[40, 70, 100, 130, 160].map((y, i) => (
        <path key={y} d={`M24 ${y} H${70 + i * 9} L${90 + i * 9} ${y - 14} H176`} />
      ))}
      {[40, 70, 100, 130, 160].map((y, i) => (
        <circle key={`c${y}`} cx={90 + i * 9} cy={y - 14} r="3.2" fill={JADE} stroke="none" />
      ))}
      <rect x="20" y="20" width="160" height="160" rx="6" stroke="rgba(232,241,238,0.18)" />
    </g>
  )
}

function HiddenLayer() {
  const cols = [
    { x: 45, n: 4 },
    { x: 100, n: 5 },
    { x: 155, n: 3 },
  ]
  const nodes = cols.map((c) => Array.from({ length: c.n }, (_, i) => ({ x: c.x, y: 100 + (i - (c.n - 1) / 2) * 32 })))
  return (
    <g>
      {nodes.slice(0, -1).flatMap((layer, li) =>
        layer.flatMap((a, ai) => nodes[li + 1].map((b, bi) => <line key={`${li}-${ai}-${bi}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="rgba(232,241,238,0.22)" strokeWidth="1" />)),
      )}
      {nodes.flat().map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r="7" fill="#0c1a2e" stroke={i % 4 === 0 ? LAV : JADE} strokeWidth="2" />
      ))}
    </g>
  )
}

function AttentionLayer() {
  return (
    <g>
      <defs>
        <radialGradient id="att-a">
          <stop offset="0" stopColor={LAV} stopOpacity="0.85" />
          <stop offset="1" stopColor={LAV} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="att-b">
          <stop offset="0" stopColor={BLUSH} stopOpacity="0.7" />
          <stop offset="1" stopColor={BLUSH} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="att-c">
          <stop offset="0" stopColor={JADE} stopOpacity="0.7" />
          <stop offset="1" stopColor={JADE} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="118" cy="82" r="52" fill="url(#att-a)" />
      <circle cx="70" cy="132" r="38" fill="url(#att-b)" />
      <circle cx="146" cy="142" r="30" fill="url(#att-c)" />
      {Array.from({ length: 6 }, (_, i) => (
        <line key={i} x1={20} y1={20 + i * 32} x2={180} y2={20 + i * 32} stroke="rgba(232,241,238,0.12)" />
      ))}
    </g>
  )
}

function OutputHead() {
  // Stylised profile of an AI head facing right, with circuitry inside.
  const head =
    'M66 176 L68 146 C52 138 44 120 46 98 C48 66 72 40 104 38 C136 36 158 58 160 86 L170 104 L160 108 L163 120 L157 124 L160 133 C157 145 142 146 130 144 L127 176 Z'
  return (
    <g>
      <defs>
        <clipPath id="head-clip">
          <path d={head} />
        </clipPath>
        <radialGradient id="eye-glow">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor={JADE} />
          <stop offset="1" stopColor={JADE} stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={head} fill="rgba(52,200,160,0.10)" stroke={JADE} strokeWidth="2" />
      <g clipPath="url(#head-clip)" fill="none" stroke="rgba(232,241,238,0.45)" strokeWidth="1.2">
        <path d="M60 70 H92 L104 82 H124" />
        <path d="M54 100 H84 L96 88" />
        <path d="M58 126 H98 L110 112 H132" />
        <path d="M80 150 V132 L92 122" />
        <circle cx="124" cy="82" r="3" fill={LAV} stroke="none" />
        <circle cx="96" cy="88" r="3" fill={LAV} stroke="none" />
        <circle cx="132" cy="112" r="3" fill={LAV} stroke="none" />
      </g>
      <circle cx="132" cy="84" r="14" fill="url(#eye-glow)" />
    </g>
  )
}

const LAYERS = [
  { label: '01 · input data', Art: InputLayer },
  { label: '02 · features', Art: FeatureLayer },
  { label: '03 · hidden layers', Art: HiddenLayer },
  { label: '04 · attention', Art: AttentionLayer },
  { label: '05 · output', Art: OutputHead },
]
const MID = (LAYERS.length - 1) / 2

const plate: Variants = {
  collapsed: (i: number) => ({ z: (i - MID) * 6, opacity: i === LAYERS.length - 1 ? 1 : 0.85 }),
  exploded: (i: number) => ({ z: (i - MID) * 62, opacity: 1, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.06 } }),
  hover: (i: number) => ({ z: (i - MID) * 80, opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }),
}

export function ExplodedModel() {
  return (
    <figure className="relative">
      <motion.div
        initial="collapsed"
        whileInView="exploded"
        whileHover="hover"
        viewport={{ once: true, amount: 0.5 }}
        className="relative grid h-[400px] place-items-center overflow-hidden rounded-2xl bg-[radial-gradient(120%_90%_at_70%_10%,#1d3f6b_0%,#122844_45%,#0a1424_100%)] ring-1 ring-white/10 sm:h-[460px]"
        style={{ perspective: '1100px' }}
      >
        {/* backdrop grid + glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(rgba(232,241,238,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(232,241,238,0.07) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            maskImage: 'radial-gradient(circle at 50% 55%, black 30%, transparent 75%)',
          }}
        />
        <div aria-hidden="true" className="absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#34c8a0]/20 blur-3xl" />

        <div
          aria-hidden="true"
          className="relative size-[190px] sm:size-[220px]"
          style={{ transformStyle: 'preserve-3d', transform: 'rotateX(58deg) rotateZ(-38deg)' }}
        >
          {LAYERS.map(({ label, Art }, i) => (
            <motion.div
              key={label}
              custom={i}
              variants={plate}
              className="absolute inset-0 rounded-xl border border-[#34c8a0]/45 bg-[#0c1a2e]/55 shadow-[0_0_30px_-8px_rgba(52,200,160,0.45)] backdrop-blur-[2px]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <svg viewBox="0 0 200 200" className="h-full w-full">
                <Art />
              </svg>
            </motion.div>
          ))}
        </div>

        <span className="absolute top-4 left-4 font-mono text-[10px] tracking-wider text-[#7fe0c4] uppercase">model.explode()</span>
        <ol className="absolute top-4 right-4 hidden space-y-1 sm:block text-right font-mono text-[10px] tracking-wider text-[#e8f1ee]/60 uppercase">
          {[...LAYERS].reverse().map(({ label }, i) => (
            <li key={label} className={i === 0 ? 'text-[#7fe0c4]' : undefined}>
              {label}
            </li>
          ))}
        </ol>
        <span className="absolute right-4 bottom-4 hidden font-mono text-[10px] text-[#e8f1ee]/45 [@media(hover:hover)]:block">hover to expand</span>
      </motion.div>
      <figcaption className="mt-3 text-center font-mono text-[11px] text-muted">
        An exploded view of a model — from raw data to a decision.
      </figcaption>
    </figure>
  )
}
