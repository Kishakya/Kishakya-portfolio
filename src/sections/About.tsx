import { Brain, Eye, Network, Sparkles } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { profile } from '../data/profile'

const icons = [Brain, Eye, Network, Sparkles]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading id="about" title="About me" />
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div className="space-y-5 text-[16px] leading-[1.8] text-body sm:text-[17px]">
            {profile.about.map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <h3 className="mb-4 font-mono text-xs tracking-wider text-muted uppercase">What I focus on</h3>
            <ul className="space-y-3">
              {profile.focus.map((f, i) => {
                const Icon = icons[i % icons.length]
                const learning = 'learning' in f && f.learning
                return (
                  <li key={f.title} className="card card-hover flex gap-4 p-4">
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-lg ${
                        learning ? 'bg-lavender/40 text-ink' : 'bg-accent-soft text-accent'
                      }`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="flex flex-wrap items-center gap-2 font-semibold text-ink">
                        {f.title}
                        {learning && (
                          <span className="rounded-full bg-lavender/40 px-2 py-0.5 font-mono text-[10px] font-normal text-ink/80">
                            learning
                          </span>
                        )}
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted">{f.text}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
