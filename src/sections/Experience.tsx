import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { experience } from '../data/experience'

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading id="experience" title="Experience & activities" />
        <ol className="relative ml-2 border-l border-line sm:ml-4">
          {experience.map((item, i) => (
            <Reveal as="li" key={item.role + item.org} delay={i * 0.04} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
              <span
                aria-hidden="true"
                className={`absolute top-1.5 -left-[7px] size-3.5 rounded-full border-2 border-bg ${
                  item.kind === 'Internship' ? 'bg-accent ring-4 ring-accent/15' : 'bg-lavender ring-4 ring-lavender/25'
                }`}
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-display text-xl font-semibold">{item.role}</h3>
                <p className="font-mono text-xs text-muted">{item.period}</p>
              </div>
              <p className="mt-1 text-sm font-medium text-accent">
                {item.org}
                <span className="ml-2 rounded-full bg-tint px-2 py-0.5 font-mono text-[10px] text-muted">{item.kind}</span>
              </p>
              <ul className="mt-4 max-w-3xl space-y-2 text-[15px] leading-relaxed text-body">
                {item.points.map((p) => (
                  <li key={p} className="relative pl-5 before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2.5 before:bg-accent">
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
