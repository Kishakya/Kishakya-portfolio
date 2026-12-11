import type { CoverMotif, Project } from '../data/types'

/*
  Illustrated cover shown until real screenshots are added to a project.
  If project.images has entries, the first image is shown instead.
*/

const W = 480
const H = 300

function Motif({ motif }: { motif: CoverMotif }) {
  const accent = 'var(--accent)'
  const ink = 'var(--ink)'
  const lav = 'var(--lavender)'
  const line = 'var(--line)'

  switch (motif) {
    case 'trajectory':
      // Vessel tracks with one anomalous loiter loop.
      return (
        <g fill="none" strokeLinecap="round">
          {[60, 110, 170, 230].map((y, i) => (
            <path key={i} d={`M20 ${y} C 140 ${y - 30}, 260 ${y + 30}, 460 ${y - 10}`} stroke={line} strokeWidth="2" strokeDasharray="2 6" />
          ))}
          <path d="M20 140 C 120 120, 190 150, 240 150 C 300 150, 300 95, 262 100 C 228 105, 236 160, 290 165 C 350 170, 400 140, 460 130" stroke={accent} strokeWidth="2.5" />
          <circle cx="262" cy="128" r="34" stroke={lav} strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="262" cy="128" r="4" fill={ink} />
        </g>
      )
    case 'scatter': {
      // Two classes with a decision boundary.
      const pts = Array.from({ length: 46 }, (_, i) => {
        const a = (i * 137.5 * Math.PI) / 180
        const r = 18 + ((i * 29) % 90)
        const cls = i % 2
        return { x: (cls ? 300 : 175) + Math.cos(a) * r * 0.9, y: (cls ? 120 : 185) + Math.sin(a) * r * 0.55, cls }
      })
      return (
        <g>
          <path d="M120 40 C 220 110, 260 190, 380 270" fill="none" stroke={ink} strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="6 5" />
          {pts.map((p, i) =>
            p.cls ? (
              <circle key={i} cx={p.x} cy={p.y} r="5" fill={accent} fillOpacity="0.85" />
            ) : (
              <rect key={i} x={p.x - 4} y={p.y - 4} width="8" height="8" rx="1.5" fill={lav} stroke={ink} strokeOpacity="0.25" />
            ),
          )}
        </g>
      )
    }
    case 'network': {
      // Agents around a central advisory node.
      const c = { x: 240, y: 150 }
      const around = [0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2 - Math.PI / 2
        return { x: c.x + Math.cos(a) * 105, y: c.y + Math.sin(a) * 95 }
      })
      return (
        <g>
          {around.map((p, i) => (
            <line key={i} x1={c.x} y1={c.y} x2={p.x} y2={p.y} stroke={line} strokeWidth="2" />
          ))}
          {around.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="14" fill="var(--surface)" stroke={i === 0 ? accent : line} strokeWidth="2.5" />
          ))}
          <circle cx={c.x} cy={c.y} r="30" fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="2" />
          <path d={`M${c.x - 9} ${c.y + 8} C ${c.x - 12} ${c.y - 10}, ${c.x + 4} ${c.y - 16}, ${c.x + 12} ${c.y - 12} C ${c.x + 10} ${c.y + 2}, ${c.x} ${c.y + 10}, ${c.x - 9} ${c.y + 8} Z`} fill={accent} />
        </g>
      )
    }
    case 'orbit':
      // Earth-observation orbit over field strips.
      return (
        <g fill="none">
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M0 ${220 + i * 18} L480 ${200 + i * 18}`} stroke={i % 2 ? accent : line} strokeOpacity={i % 2 ? 0.45 : 1} strokeWidth="9" />
          ))}
          <ellipse cx="240" cy="110" rx="170" ry="48" stroke={ink} strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="5 6" />
          <circle cx="240" cy="110" r="34" fill={lav} fillOpacity="0.55" stroke={ink} strokeOpacity="0.3" />
          <rect x="388" y="82" width="22" height="12" rx="2" fill={accent} transform="rotate(-15 399 88)" />
          <path d="M399 98 L360 200" stroke={accent} strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="3 4" />
        </g>
      )
    case 'leaf':
      return (
        <g>
          <path d="M150 250 C 120 150, 200 60, 330 50 C 340 170, 270 250, 150 250 Z" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="2" />
          <path d="M150 250 C 210 180, 260 120, 325 56" fill="none" stroke={accent} strokeWidth="2" />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${185 + i * 30} ${208 - i * 36} l ${-28 + i * 2} -14`} stroke={accent} strokeWidth="1.5" />
          ))}
          <circle cx="262" cy="150" r="9" fill={lav} stroke={ink} strokeOpacity="0.3" />
          <circle cx="230" cy="118" r="6" fill={lav} stroke={ink} strokeOpacity="0.3" />
          <rect x="205" y="90" width="85" height="85" rx="6" fill="none" stroke={ink} strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="6 5" />
        </g>
      )
    case 'route':
      return (
        <g fill="none">
          <path d="M60 240 C 140 240, 120 150, 210 150 S 300 70, 420 70" stroke={accent} strokeWidth="3" strokeDasharray="1 9" strokeLinecap="round" />
          {[
            [60, 240],
            [210, 150],
            [420, 70],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="12" fill="var(--surface)" stroke={i === 2 ? accent : ink} strokeOpacity={i === 2 ? 1 : 0.4} strokeWidth="2" />
              <circle cx={x} cy={y} r="4" fill={i === 2 ? accent : lav} />
            </g>
          ))}
        </g>
      )
    default:
      return (
        <g>
          {Array.from({ length: 6 }, (_, r) =>
            Array.from({ length: 10 }, (_, c) => (
              <rect key={`${r}-${c}`} x={40 + c * 42} y={30 + r * 42} width="30" height="30" rx="5" fill={(r * 3 + c) % 7 === 0 ? accent : line} fillOpacity={(r * 3 + c) % 7 === 0 ? 0.5 : 0.6} />
            )),
          )}
        </g>
      )
  }
}

export function ProjectCover({ project, className = '' }: { project: Project; className?: string }) {
  const img = project.images?.[0]
  if (img) {
    return (
      <img
        src={img.src}
        alt={img.alt}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover object-top ${className}`}
      />
    )
  }
  return (
    <div className={`relative h-full w-full overflow-hidden bg-gradient-to-br from-tint via-pale to-lavender/40 ${className}`}>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <Motif motif={project.motif} />
      </svg>
      <span className="absolute bottom-3 left-4 font-mono text-[11px] tracking-wider text-ink/45 uppercase">
        {project.title}
      </span>
    </div>
  )
}
