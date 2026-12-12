import { Reveal } from './Reveal'

export function SectionHeading({
  index,
  eyebrow,
  title,
  lead,
  id,
}: {
  index: string
  eyebrow: string
  title: string
  lead?: string
  id?: string
}) {
  return (
    <Reveal className="mb-10 max-w-2xl sm:mb-14">
      <p className="mb-4 flex items-center gap-3 font-mono text-xs tracking-wider text-accent uppercase">
        <span className="text-muted">{index}</span>
        <span className="h-px w-8 bg-accent/50" aria-hidden />
        {eyebrow}
      </p>
      <h2 id={id} className="text-3xl font-semibold sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
        {title}
      </h2>
      {lead && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{lead}</p>}
    </Reveal>
  )
}
