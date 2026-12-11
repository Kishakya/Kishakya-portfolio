import { BadgeCheck, ExternalLink } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { certGroups } from '../data/certifications'

export function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certifications-title" className="bg-tint py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading id="certifications" title="Certifications" intro="Completed courses and workshops. Links open the issuer’s verification page." />
        <div className="space-y-12">
          {certGroups.map((g) => (
            <div key={g.title}>
              <h3 className="mb-4 flex items-center gap-3 font-mono text-xs tracking-wider text-accent uppercase">
                {g.title}
                <span className="h-px flex-1 bg-line" aria-hidden="true" />
              </h3>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map((c, i) => (
                  <Reveal as="li" key={c.name} delay={(i % 3) * 0.04} className="card card-hover flex flex-col p-5">
                    <div className="flex items-start gap-3">
                      <BadgeCheck className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                      <div className="min-w-0">
                        <h4 className="font-semibold leading-snug text-ink">{c.name}</h4>
                        <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-1 flex-wrap items-end justify-between gap-2 pl-8">
                      <span className="font-mono text-xs text-muted">{c.date || 'Completed'}</span>
                      {c.verify ? (
                        <a href={c.verify} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline">
                          Verify{c.code ? ` · ${c.code}` : ''}
                          <ExternalLink className="size-3" aria-hidden="true" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : c.code ? (
                        <span className="font-mono text-[11px] text-muted">ID {c.code}</span>
                      ) : null}
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
