// Decorative layered-network motif used behind the hero portrait.
// Deterministic (seeded) so it renders identically every time.

const LAYERS = [4, 6, 7, 5, 3]
const W = 640
const H = 560

function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

const rand = seeded(7)
const nodes = LAYERS.map((count, li) => {
  const x = 50 + (li * (W - 100)) / (LAYERS.length - 1)
  const gap = (H - 80) / (count + 1)
  return Array.from({ length: count }, (_, i) => ({ x, y: 40 + gap * (i + 1) + (rand() - 0.5) * 18 }))
})

const edges: { x1: number; y1: number; x2: number; y2: number; flow: boolean }[] = []
nodes.slice(0, -1).forEach((layer, li) => {
  layer.forEach((a) => {
    nodes[li + 1].forEach((b) => {
      const r = rand()
      if (r < 0.55) edges.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, flow: r < 0.09 })
    })
  })
})

export function NeuralBackdrop({ className = '' }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} aria-hidden="true" focusable="false">
      <g strokeWidth="1">
        {edges.map(({ flow, ...pos }, i) => (
          <line
            key={i}
            {...pos}
            stroke={flow ? 'var(--accent)' : 'var(--line)'}
            strokeOpacity={flow ? 0.7 : 0.9}
            className={flow ? 'edge-flow' : undefined}
          />
        ))}
      </g>
      {nodes.flat().map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r={i % 5 === 0 ? 9 : 6} fill="var(--bg)" stroke="var(--line)" strokeWidth="1.5" />
          <circle
            cx={n.x}
            cy={n.y}
            r={i % 5 === 0 ? 4 : 2.5}
            fill={i % 7 === 0 ? 'var(--lavender)' : 'var(--accent)'}
            className="node-pulse"
            style={{ animationDelay: `${(i % 9) * 0.45}s` }}
          />
        </g>
      ))}
    </svg>
  )
}
