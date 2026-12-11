import { sectionNumber, type SectionId } from '../data/navigation'
import { Reveal } from './Reveal'

type Props = {
  id: SectionId
  title: string
  intro?: string
}

/** "01. About me ———" style heading shared by every home-page section. */
export function SectionHeading({ id, title, intro }: Props) {
  return (
    <Reveal className="mb-10 sm:mb-14">
      <div className="flex items-center gap-4">
        <span className="font-mono text-sm text-accent">{sectionNumber(id)}.</span>
        <h2 id={`${id}-title`} className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <span aria-hidden="true" className="ml-2 h-px flex-1 bg-gradient-to-r from-line via-line to-transparent" />
      </div>
      {intro && <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{intro}</p>}
    </Reveal>
  )
}
