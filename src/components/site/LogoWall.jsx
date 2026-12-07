import Reveal from './Reveal'
import Section, { SectionHead } from './Section'

// Grid of real brand logos with their names, used on the bill payment pages
export default function LogoWall({ eyebrow, title, accent, text, items, columns = 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-6' }) {
  return (
    <Section>
      <SectionHead eyebrow={eyebrow} title={title} accent={accent}>
        {text}
      </SectionHead>
      <ul className={`mt-12 grid gap-3 ${columns}`}>
        {items.map((item, index) => (
          <Reveal as="li" key={item.name} delay={(index % 6) * 60}>
            <div className="group flex flex-col items-center gap-3 rounded-2xl border border-line bg-panel px-3 py-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 dark:hover:border-accent/40">
              <span className="grid size-14 place-items-center overflow-hidden rounded-xl bg-white ring-1 ring-black/5">
                <img src={item.src} alt="" loading="lazy" className="size-10 object-contain" />
              </span>
              <span className="text-[13px] font-semibold text-content">{item.name}</span>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
