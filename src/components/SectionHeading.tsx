import { motion } from 'motion/react'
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
        <h2 id={`${id}-title`} className="font-display text-4xl sm:text-5xl">
          {title}
        </h2>
        <motion.span
          aria-hidden="true"
          className="ml-2 h-px flex-1 origin-left bg-gradient-to-r from-accent/60 via-line to-transparent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        />
      </div>
      {intro && <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{intro}</p>}
    </Reveal>
  )
}
