import { useState } from 'react'

// Accordion where each answer slides open smoothly
export default function Faq({ items }) {
  const [open, setOpen] = useState(0)

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, index) => {
        const isOpen = open === index
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : index)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-accent"
              >
                <span className="text-[16px] font-semibold text-content transition-colors group-hover:text-primary dark:group-hover:text-accent">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className={`relative size-6 shrink-0 rounded-full border border-line transition-all duration-300 ${
                    isOpen ? 'rotate-45 border-primary bg-primary dark:border-accent dark:bg-accent' : ''
                  }`}
                >
                  <span className={`absolute top-1/2 left-1/2 h-px w-2.5 -translate-x-1/2 ${isOpen ? 'bg-concrete dark:bg-everglade' : 'bg-content'}`} />
                  <span className={`absolute top-1/2 left-1/2 h-2.5 w-px -translate-y-1/2 ${isOpen ? 'bg-concrete dark:bg-everglade' : 'bg-content'}`} />
                </span>
              </button>
            </h3>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out motion-reduce:transition-none ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-5 text-[15px] leading-relaxed text-muted">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
