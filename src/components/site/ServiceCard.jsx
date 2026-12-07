import { Link } from 'react-router'
import ArrowUpRight from '~icons/ph/arrow-up-right'

// Link card for a service, used in the home grid and the related-services row
export default function ServiceCard({ service, className = '', children }) {
  return (
    <Link
      to={service.to}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-panel p-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_28px_50px_-28px_rgb(28_64_46/0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:hover:border-accent/40 dark:hover:shadow-[0_28px_50px_-28px_rgb(0_0_0/0.7)] dark:focus-visible:outline-accent ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <p className="text-[10.5px] font-semibold tracking-[0.2em] text-muted uppercase">{service.group}</p>
        <span className="grid size-8 place-items-center rounded-full border border-line text-content transition-all duration-300 group-hover:border-transparent group-hover:bg-accent group-hover:text-everglade">
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-12" />
        </span>
      </div>
      <h3 className="headline mt-5 text-[1.9rem] text-content">{service.name}</h3>
      <p className="mt-2.5 max-w-sm text-[14.5px] leading-relaxed text-muted">{service.blurb}</p>
      {children && <div className="mt-auto pt-6">{children}</div>}
    </Link>
  )
}
