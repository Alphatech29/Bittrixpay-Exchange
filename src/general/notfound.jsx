import { Headline } from '../components/site/Section'
import SiteButton from '../components/site/SiteButton'

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-[78svh] items-center overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 size-176 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl dark:bg-accent/8" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--border)_1px,transparent_0)] bg-size-[30px_30px] mask-[radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      </div>

      <div className="wrap py-16 text-center">
        <p className="headline text-[7rem] leading-none text-primary sm:text-[10rem] dark:text-accent">404</p>
        <Headline as="h1" accent="that page." className="mt-4">
          We could not find
        </Headline>
        <p className="mx-auto mt-5 max-w-md text-[16px] leading-relaxed text-muted">
          The link might be broken or the page may have moved. Your wallet, your crypto and your data are all safe
          either way.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <SiteButton to="/" size="lg" arrow>
            Back to home
          </SiteButton>
          <SiteButton to="/contact" variant="outline" size="lg">
            Contact support
          </SiteButton>
        </div>
      </div>
    </main>
  )
}
