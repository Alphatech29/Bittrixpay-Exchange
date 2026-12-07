import { usePublicSettings } from '../../hooks/usePublicSettings'

// App Store and Google Play badges, each shown only when the admin has set its link
export default function StoreBadges({ className = '' }) {
  const { storeLinks: links } = usePublicSettings()
  const link =
    'rounded-lg transition duration-300 hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

  if (!links.ios && !links.android) return null

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {links.ios && (
        <a href={links.ios} target="_blank" rel="noopener noreferrer" aria-label="Download on the App Store" className={link}>
          <img src="/badges/app-store.svg" alt="Download on the App Store" width="120" height="40" className="h-10 w-auto" />
        </a>
      )}
      {links.android && (
        <a href={links.android} target="_blank" rel="noopener noreferrer" aria-label="Get it on Google Play" className={link}>
          <img src="/badges/google-play.png" alt="Get it on Google Play" width="564" height="168" className="h-10 w-auto" />
        </a>
      )}
    </div>
  )
}
