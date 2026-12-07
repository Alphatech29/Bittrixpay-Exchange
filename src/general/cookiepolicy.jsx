import { useEffect, useState } from 'react'
import { SITE } from '../constants/site'
import { Link } from 'react-router'
import { List, P } from '../components/site/LegalBits'
import { clearStoredTheme, getStoredTheme, useTheme } from '../theme'

const EFFECTIVE = '7 December 2026'

const LABEL = 'text-[11px] font-semibold tracking-[0.24em] uppercase'

const GLANCE = [
  { label: 'Advertising cookies', value: 'None' },
  { label: 'Analytics or tracking', value: 'None' },
  { label: 'Cookies set by this website', value: 'None' },
  { label: 'Browser storage on this website', value: 'One item' },
  { label: 'Outside font services', value: 'None' },
  { label: 'Sale of your data', value: 'Never' },
]

const CATEGORY_STYLES = {
  necessary: 'bg-primary/10 text-primary ring-primary/20 dark:bg-accent/10 dark:text-accent dark:ring-accent/25',
  preference: 'bg-card text-content ring-line',
  third: 'bg-golden-dream/15 text-everglade ring-golden-dream/40 dark:text-golden-dream',
}

const CATEGORY_NAMES = {
  necessary: 'Strictly necessary',
  preference: 'Preference',
  third: 'Third party',
}

const WEBSITE_ITEMS = [
  {
    name: 'theme',
    where: 'Local storage in your browser',
    purpose: 'Remembers whether you chose the light or dark appearance. It is saved only when you use the theme switch and is never sent to us.',
    category: 'preference',
    duration: 'Until you clear it or switch back',
  },
]

const WEBSITE_THIRD_PARTIES = [
  {
    name: 'Binance public market data',
    where: 'Crypto page',
    purpose: 'Supplies live coin prices and 24 hour charts. Your browser fetches the prices directly, which shares your IP address with the provider. No account, key or cookie is involved.',
    category: 'third',
    duration: 'No storage by us',
  },
  {
    name: 'Share and store links',
    where: 'Blog articles, footer and buttons',
    purpose: 'WhatsApp, Facebook, X, Instagram, the App Store and Google Play are contacted only if you click their link. Their own cookie and privacy policies then apply.',
    category: 'third',
    duration: 'Set by those services',
  },
]

const APP_SECURE = [
  {
    name: 'Sign-in tokens',
    where: 'Secure keystore (iOS Keychain or Android Keystore), this device only',
    purpose: 'Keep you signed in and let the app prove to our servers that requests come from your session. Stored encrypted and never in plain app storage.',
    category: 'necessary',
    duration: 'Until you sign out or uninstall the app',
  },
  {
    name: 'Biometric unlock key',
    where: 'Secure keystore, locked to your enrolled fingerprint or face',
    purpose: 'Lets you unlock with fingerprint or face if you turn it on. The match happens on your phone. We never receive your fingerprint or face data.',
    category: 'necessary',
    duration: 'Until you turn it off, sign out, or change your enrolled biometrics',
  },
]

const APP_STORAGE = [
  {
    name: 'Remembered account',
    where: 'App storage',
    purpose: 'If Remember me is on, keeps basic profile details so the PIN screen can recognise you, and keeps your email to prefill the sign-in form. Never your password or PIN.',
    category: 'necessary',
    duration: 'Profile until sign out. Email until you turn Remember me off',
  },
  {
    name: 'App lock timer',
    where: 'App storage',
    purpose: 'Records when the app was last left, so it asks for your PIN again after 90 seconds away.',
    category: 'necessary',
    duration: 'Cleared when you unlock or sign out',
  },
  {
    name: 'Offline copies',
    where: 'App storage',
    purpose: 'Your last loaded balance, transaction history, notifications, eSIM orders and help articles, so the app can show them on a weak connection.',
    category: 'necessary',
    duration: 'Erased when you sign out',
  },
  {
    name: 'Saved recipients',
    where: 'App storage',
    purpose: 'Up to eight phone numbers and networks you recently bought airtime or data for, so you can repeat a purchase quickly.',
    category: 'preference',
    duration: 'Erased when you sign out',
  },
  {
    name: 'Read notifications',
    where: 'App storage',
    purpose: 'Remembers which notifications you have already opened.',
    category: 'preference',
    duration: 'Erased when you sign out',
  },
  {
    name: 'Settings',
    where: 'App storage',
    purpose: 'Your appearance, region, language, Remember me and biometric choices.',
    category: 'preference',
    duration: 'Until you change them or uninstall the app',
  },
  {
    name: 'Safety notices',
    where: 'App storage',
    purpose: 'Remembers that you have seen the rooted or jailbroken device warning and when you were last reminded about an app update.',
    category: 'necessary',
    duration: 'Until you uninstall the app',
  },
]

const APP_SERVICES = [
  {
    name: 'Push notification token',
    where: 'Firebase Cloud Messaging (Google) and our servers',
    purpose: 'A token issued for your device so we can deliver sign-in alerts, transaction updates and news. We link it to your account to send it messages.',
    category: 'third',
    duration: 'Removed from our records when you sign out',
  },
  {
    name: 'App and device details',
    where: 'Sent with each request to our servers',
    purpose: 'App version, platform and device name, used to keep the app compatible and to show your active sessions so you can spot one that is not yours.',
    category: 'necessary',
    duration: 'Kept with session and security records, as the Privacy Policy explains',
  },
]

// One row per stored item: a table on wide screens, stacked cards on phones
function Register({ items, caption }) {
  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-line">
      <p className="sr-only">{caption}</p>
      <div className="hidden grid-cols-[1.1fr_2fr_1fr] gap-6 bg-card px-5 py-3 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase md:grid">
        <span>Item</span>
        <span>Purpose</span>
        <span>How long</span>
      </div>
      {items.map((item) => (
        <div key={item.name} className="grid gap-3 border-t border-line px-5 py-5 first:border-t-0 md:grid-cols-[1.1fr_2fr_1fr] md:gap-6 md:first:border-t">
          <div>
            <p className="font-semibold text-content">{item.name}</p>
            <p className="mt-1 text-[12.5px] leading-snug text-muted">{item.where}</p>
            <span className={`mt-3 inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${CATEGORY_STYLES[item.category]}`}>
              {CATEGORY_NAMES[item.category]}
            </span>
          </div>
          <p className="text-[14px] leading-relaxed">{item.purpose}</p>
          <p className="text-[13.5px] leading-relaxed text-content">{item.duration}</p>
        </div>
      ))}
    </div>
  )
}

// Live view of what this website has saved in the visitor's browser, with a way to remove it
function BrowserCheck() {
  const { theme } = useTheme()
  const [stored, setStored] = useState(null)

  useEffect(() => {
    setStored(getStoredTheme())
  }, [theme])

  const remove = () => {
    clearStoredTheme()
    setStored(null)
  }

  return (
    <div className="rounded-3xl bg-deep p-6 text-concrete ring-1 ring-golden-dream/20 sm:p-7">
      <p className={`${LABEL} text-golden-dream`}>This browser, right now</p>
      <div className="mt-5 flex items-start justify-between gap-6 border-b border-concrete/10 pb-5">
        <div>
          <p className="text-[14px] font-semibold">Theme preference</p>
          <p className="mt-1 text-[13px] text-concrete/60">
            {stored ? `Saved as ${stored === 'dark' ? 'dark' : 'light'}` : 'Nothing saved. The site uses its default appearance.'}
          </p>
        </div>
        {stored && (
          <button
            type="button"
            onClick={remove}
            className="shrink-0 rounded-full px-4 py-2 text-[12.5px] font-semibold text-concrete ring-1 ring-concrete/25 transition-colors hover:bg-concrete/10"
          >
            Remove
          </button>
        )}
      </div>
      <p className="mt-5 text-[13px] leading-relaxed text-concrete/60">
        That is the only thing this website stores on your device. Removing it resets the appearance to light.
      </p>
    </div>
  )
}

const SECTIONS = [
  {
    id: 'scope',
    title: 'Introduction and scope',
    clauses: [
      <>
        This Cookie Policy explains how {SITE.legalName}, a company registered in Nigeria
        (&quot;Bittrixpay&quot;, &quot;we&quot;, &quot;us&quot;), uses cookies and similar
        technologies on the website at bittrixpay.com (the &quot;Website&quot;) and in the Bittrixpay mobile app for Android and iOS
        (the &quot;App&quot;).
      </>,
      <>
        It forms part of, and should be read with, our <Link to="/privacy-policy">Privacy Policy</Link> and our{' '}
        <Link to="/terms-of-service">Terms of Service</Link>. Where this policy refers to personal data, the Privacy Policy explains
        how that data is used, shared, kept and protected, and the rights you have over it.
      </>,
      <>
        This policy does not cover websites or services run by others, even when we link to them, nor the internal tools our
        staff use to operate Bittrixpay.
      </>,
    ],
  },
  {
    id: 'definitions',
    title: 'Definitions',
    clauses: [
      <><strong>Cookies</strong> are small text files a website places in your browser to recognise it on later visits.</>,
      <>
        <strong>Similar technologies</strong> means other ways of storing or reading information on your device, including
        browser local storage, an app&apos;s on-device storage, the secure keystore of your phone and device tokens used for push
        notifications.
      </>,
      <>
        <strong>Strictly necessary</strong> items are those without which a service you asked for cannot work or cannot be kept
        secure. <strong>Preference</strong> items remember choices you have made. <strong>Analytics</strong> and{' '}
        <strong>advertising</strong> items measure behaviour or target advertising. We use no analytics or advertising items.
      </>,
    ],
  },
  {
    id: 'approach',
    title: 'Our approach',
    clauses: [
      <>We keep the use of these technologies to the minimum needed to run a secure service. In particular, we do not:</>,
    ],
    after: (
      <div className="pl-[3.25rem]">
        <List
        items={[
          'use advertising, retargeting or social media tracking cookies or pixels;',
          'use third-party analytics, session recording or behavioural profiling tools on the Website or in the App;',
          'read your device advertising identifier or track you across other websites and apps;',
          'sell, rent or trade any information collected through these technologies.',
        ]}
        />
      </div>
    ),
  },
  {
    id: 'website',
    title: 'The Website',
    clauses: [
      <>
        The Website does not set cookies. Requests the Website makes to our own servers, for example to load app store links,
        contact details and gift card rates, are made without cookies.
      </>,
      <>
        Our typefaces, Inter and Plus Jakarta Sans, are stored on and served from our own servers. Loading a page does not contact
        Google Fonts or any other font provider, so no outside party receives your IP address or browser details for that
        purpose.
      </>,
      <>The Website stores one item in your browser:</>,
    ],
    after: <Register items={WEBSITE_ITEMS} caption="Browser storage used by the Website" />,
  },
  {
    id: 'website-third-parties',
    title: 'Third parties on the Website',
    clauses: [
      <>
        Some content is delivered by other providers. When your browser fetches it, that provider receives technical details
        such as your IP address and browser type, and handles them under its own policies. We do not allow these requests to carry
        cookies on our behalf, and we receive nothing back about you.
      </>,
    ],
    after: <Register items={WEBSITE_THIRD_PARTIES} caption="Third-party services contacted by the Website" />,
  },
  {
    id: 'app',
    title: 'The App',
    clauses: [
      <>
        The App does not use browser cookies. To keep you signed in, protect your account and work on a weak connection, it stores
        information on your device as described below.
      </>,
      <>Items kept in your phone&apos;s secure keystore, encrypted and tied to this device:</>,
    ],
    after: (
      <>
        <Register items={APP_SECURE} caption="Items in the secure keystore" />
        <ClauseText number="6.3">Items kept in the App&apos;s own storage on your device:</ClauseText>
        <Register items={APP_STORAGE} caption="Items in app storage" />
        <ClauseText number="6.4">Information exchanged with services to make the App work:</ClauseText>
        <Register items={APP_SERVICES} caption="Tokens and request details" />
        <ClauseText number="6.5">
          Screens that show sensitive information are protected against screenshots and screen recording. Signing out removes
          your sign-in tokens, biometric unlock, offline copies, saved recipients and notification history from the device, and
          stops push notifications to it.
        </ClauseText>
      </>
    ),
  },
  {
    id: 'lawful-basis',
    title: 'Legal basis and consent',
    clauses: [
      <>
        We use these technologies in line with the Nigeria Data Protection Act 2023 and the directives of the Nigeria Data
        Protection Commission.
      </>,
      <>
        Strictly necessary items are used because they are required to provide the service you requested and to keep it secure,
        which is part of our contract with you and our legitimate interest in protecting your account. Preference items are
        created only when you make the choice they remember.
      </>,
      <>
        Because we use no analytics, advertising or other non-essential cookies, the Website does not show a cookie consent
        banner. If that changes, we will ask for your consent before any non-essential item is set, and you will be able to
        withdraw it at any time.
      </>,
    ],
  },
  {
    id: 'choices',
    title: 'Your choices',
    clauses: [
      <>
        On the Website, you can remove the theme preference with the control on this page, or clear site data for bittrixpay.com
        in your browser settings. Most browsers also let you block storage entirely. The Website will still work, but will not
        remember your theme.
      </>,
      <>
        In the App, you can turn Remember me and biometric unlock off in Settings, turn notifications off in your phone settings,
        and sign out to erase the items described in clause 6.5. Uninstalling the App removes everything it stored on your device.
      </>,
      <>
        Removing items from your device does not delete records we are required to keep on our servers. To ask about those, or to
        delete your account, see our <Link to="/privacy-policy">Privacy Policy</Link>.
      </>,
      <>
        For questions about this policy or how we use these technologies, contact our Data Protection Officer through the Help Center
        in the app. You also have the right to complain to the Nigeria Data Protection Commission
        at ndpc.gov.ng.
      </>,
    ],
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    clauses: [
      <>
        We will update this policy before we change how we use these technologies. The effective date at the top shows when it
        last changed. Where a change is significant, or the law requires it, we will tell you in the App or on the Website, and
        ask for consent where consent is needed.
      </>,
    ],
  },
]

function ClauseText({ number, children }) {
  return (
    <div className="mt-6 grid grid-cols-[2.75rem_minmax(0,1fr)] gap-2">
      <span className="pt-0.5 font-mono text-[12.5px] text-muted">{number}</span>
      <p className="leading-relaxed">{children}</p>
    </div>
  )
}

function Contents({ active }) {
  return (
    <nav aria-label="Sections of this policy" className="lg:sticky lg:top-24 lg:self-start">
      <p className={`${LABEL} text-primary dark:text-accent`}>Contents</p>
      <ol className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-0.5 lg:overflow-visible lg:border-l lg:border-line lg:pb-0">
        {SECTIONS.map((section, index) => {
          const isActive = section.id === active
          return (
            <li key={section.id} className="shrink-0">
              <a
                href={`#${section.id}`}
                className={`flex gap-3 rounded-full px-3.5 py-1.5 text-[13.5px] whitespace-nowrap transition-colors duration-300 lg:-ml-px lg:rounded-none lg:border-l-2 lg:py-2 lg:pl-4 lg:whitespace-normal ${
                  isActive
                    ? 'bg-card font-semibold text-content ring-1 ring-line lg:border-primary lg:bg-transparent lg:ring-0 dark:lg:border-accent'
                    : 'text-muted hover:text-content lg:border-transparent'
                }`}
              >
                <span className="font-mono text-[12px] opacity-60">{String(index + 1).padStart(2, '0')}</span>
                {section.title}
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default function CookiePolicy() {
  const [active, setActive] = useState(SECTIONS[0].id)

  useEffect(() => {
    const elements = SECTIONS.map((section) => document.getElementById(section.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-20% 0px -65% 0px' }
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <main>
      <header className="relative isolate overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.5]"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, var(--border) 0 1px, transparent 1px 44px)',
            maskImage: 'linear-gradient(to bottom, black, transparent 85%)',
          }}
        />
        <div className="wrap grid gap-12 pt-14 pb-14 sm:pt-20 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16 lg:pb-20">
          <div>
            <p className={`${LABEL} text-primary dark:text-accent`}>Legal</p>
            <h1 className="headline mt-5 text-[2.8rem] text-content sm:text-[4rem]">Cookie Policy</h1>
            <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-muted">
              What Bittrixpay stores on your browser and your phone, why each item exists, how long it stays, and how you can
              remove it. No advertising, no analytics, no tracking.
            </p>
            <dl className="mt-9 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6 text-[13px]">
              <div>
                <dt className="text-muted">Effective</dt>
                <dd className="mt-1 font-semibold text-content">{EFFECTIVE}</dd>
              </div>
              <div>
                <dt className="text-muted">Applies to</dt>
                <dd className="mt-1 font-semibold text-content">bittrixpay.com and the Bittrixpay app</dd>
              </div>
              <div>
                <dt className="text-muted">Governing law</dt>
                <dd className="mt-1 font-semibold text-content">Nigeria Data Protection Act 2023</dd>
              </div>
            </dl>
          </div>

          <div className="space-y-4">
            <div className="rounded-3xl border border-line bg-panel p-6 sm:p-7">
              <p className={`${LABEL} text-muted`}>At a glance</p>
              <dl className="mt-4 divide-y divide-line">
                {GLANCE.map((item) => (
                  <div key={item.label} className="flex items-baseline justify-between gap-4 py-3 text-[14px]">
                    <dt className="text-muted">{item.label}</dt>
                    <dd className="font-semibold text-content">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <BrowserCheck />
          </div>
        </div>
      </header>

      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-10 py-14 sm:py-20 lg:grid-cols-[15rem_minmax(0,48rem)] lg:justify-center lg:gap-20">
        <Contents active={active} />

        <div className="text-[15.5px] text-muted [&_a]:font-semibold [&_a]:text-content [&_a]:underline [&_a]:decoration-golden-dream [&_a]:decoration-2 [&_a]:underline-offset-4 [&_strong]:font-semibold [&_strong]:text-content">
          {SECTIONS.map((section, index) => {
            const number = index + 1
            return (
              <section key={section.id} id={section.id} className="scroll-mt-28 border-t border-line py-12 first:border-t-0 first:pt-0">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[13px] text-primary dark:text-accent">{String(number).padStart(2, '0')}</span>
                  <h2 className="headline text-[1.75rem] text-content sm:text-[2rem]">{section.title}</h2>
                </div>
                {section.clauses.map((clause, clauseIndex) => (
                  <ClauseText key={clauseIndex} number={`${number}.${clauseIndex + 1}`}>
                    {clause}
                  </ClauseText>
                ))}
                {section.after && <div className="mt-2">{section.after}</div>}
              </section>
            )
          })}

          <P>
            <span className="text-[13px]">This policy is provided for transparency and does not limit any right you have under Nigerian law.</span>
          </P>
        </div>
      </div>
    </main>
  )
}
