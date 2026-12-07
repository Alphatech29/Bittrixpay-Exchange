import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import dashboardImage from '../assets/mockups/dashboard.webp'
import digitalImage from '../assets/mockups/digital.webp'
import walletImage from '../assets/mockups/wallet.webp'
import BlogCover from '../components/site/BlogCover'
import Bubbles from '../components/site/home/Bubbles'
import OrbitStage from '../components/site/home/OrbitStage'
import Reveal from '../components/site/Reveal'
import SiteButton from '../components/site/SiteButton'
import StoreBadges from '../components/site/StoreBadges'
import { useBlogPosts } from '../hooks/useBlog'
import { formatPostDate } from '../utils/blogFormat'
import { GIFT_CARD_BRANDS } from '../constants/giftCards'
import { COIN_LOGOS, DISCO_LOGOS, FLAGS, NETWORK_LOGOS, SERVICES } from '../constants/site'

const LABEL = 'text-[11px] font-semibold tracking-[0.24em] uppercase'

const FACTS = [
  { value: '20', label: 'Gift cards in a single sale' },
  { value: '7', label: 'Coins you can convert to Naira' },
  { value: '190+', label: 'Countries for eSIM data' },
  { value: '2', label: 'Ways to earn: referrals and ambassadors' },
]

const giftLogos = ['amazon', 'apple', 'steam', 'googleplay'].map((key) => GIFT_CARD_BRANDS.find((brand) => brand.key === key))

const INDEX = [
  {
    key: 'gift-cards',
    text: 'Check the live rate, submit your card for review and get Naira you can withdraw once it is approved.',
    logos: giftLogos,
  },
  {
    key: 'crypto',
    text: 'Deposit Bitcoin, USDT and five other coins, convert them to Naira once confirmed and withdraw to your bank.',
    logos: COIN_LOGOS.slice(0, 5),
    round: true,
  },
  {
    key: 'esim',
    text: 'Data plans for more than 190 countries, installed in minutes and ready before you land.',
    logos: FLAGS.slice(0, 5),
    round: true,
    cover: true,
  },
  {
    key: 'virtual-numbers',
    text: 'A temporary number from another country, just long enough to receive a verification code.',
    code: '482913',
  },
  {
    key: 'digital-accounts',
    text: 'Ready social, VPN, subscription and AI accounts, with the login details waiting in the app.',
    tags: ['Social', 'VPN', 'AI'],
  },
  {
    key: 'airtime-data',
    text: 'Top up any MTN, Airtel, Glo or 9mobile line in seconds, whether it is yours or someone else’s.',
    logos: NETWORK_LOGOS,
  },
  {
    key: 'electricity',
    text: 'Pay prepaid or postpaid meters across twelve distribution companies and get your token at once.',
    logos: DISCO_LOGOS.slice(0, 5),
  },
].map((row) => ({ ...row, service: SERVICES.find((service) => service.key === row.key) }))

const TOUR = [
  {
    tab: 'Wallet',
    title: 'Your Naira, ready to withdraw.',
    text: 'Gift card payouts and converted crypto land in one Naira balance. Withdraw it to your own bank account, or spend it on any service in the app.',
    points: ['Gift card payouts credited after approval', 'Crypto converted to Naira in a few taps', 'Withdraw to your own bank account'],
    image: walletImage,
    alt: 'The Bittrixpay wallet with crypto assets and their values',
  },
  {
    tab: 'Home',
    title: 'Every service, one tap away.',
    text: 'Your shortcuts live on the home screen, with recent activity and receipts right underneath, so nothing gets lost.',
    points: ['Shortcuts for every service', 'Recent activity at a glance', 'A receipt for every payment'],
    image: dashboardImage,
    alt: 'The Bittrixpay home screen with quick actions and recent activity',
  },
  {
    tab: 'Digital accounts',
    title: 'Accounts, delivered in seconds.',
    text: 'Browse by category, pay in Naira and open your login details on a private screen the moment you buy.',
    points: ['Social, messaging, VPN and AI', 'Priced clearly in Naira', 'Logins kept on a private screen'],
    image: digitalImage,
    alt: 'The Bittrixpay digital accounts catalogue',
  },
]

const CHAPTERS = [
  { title: 'Create your account', text: 'Sign up with your email and phone number, confirm your email and set your PINs. It takes about two minutes.' },
  { title: 'Sell a card or send crypto', text: 'Submit a gift card for review, or send crypto to your personal deposit address and wait for it to confirm on the chain.' },
  { title: 'Withdraw or spend', text: 'Withdraw your Naira to your own bank account, or use it for eSIMs, virtual numbers, digital accounts and everyday bills.' },
]

const PROTECTIONS = [
  { title: 'A PIN for every withdrawal', text: 'Swaps and withdrawals ask for a separate four digit PIN, so an unlocked phone is never enough.' },
  { title: 'Your face or fingerprint', text: 'Unlock the app with biometrics, with your session kept in your phone’s secure storage.' },
  { title: 'Limits that grow with you', text: 'Verify your identity whenever you need higher purchase limits.' },
  { title: 'Prices you can see', text: 'Every price is shown before you pay. Network fees apply to crypto deposits, and bank transfer deposits carry no extra Bittrixpay fee.' },
]

const QUESTIONS = [
  {
    q: 'How do I open an account?',
    a: 'Download the app, tap Sign Up and enter your email, phone number and a password. Confirm your email and your account is ready.',
  },
  {
    q: 'Is Bittrixpay a bank?',
    a: 'No, and it is not a mobile money wallet either. Bittrixpay is a middleman. You sell gift cards or convert crypto to Naira, then withdraw to your own bank account or use the balance to buy services in the app.',
  },
  {
    q: 'How do I sell a gift card?',
    a: 'Choose the card, its country and type, enter the value and add the code or photos. Our team reviews it, and once approved the Naira is credited at the rate shown when you submitted.',
  },
  {
    q: 'How do referrals work?',
    a: 'Share your referral code from the app. When someone new signs up with it and completes a qualifying transaction, you earn a referral reward.',
  },
  {
    q: 'How fast are withdrawals?',
    a: 'Withdrawals go straight to your own Nigerian bank account and usually arrive within minutes. At very busy times it can take up to 24 hours.',
  },
  {
    q: 'How do I make a deposit?',
    a: 'Tap Deposit and choose Local to transfer Naira to your dedicated account number, or Crypto to send coins to your personal deposit address.',
  },
  {
    q: 'Can I use Bittrixpay outside Nigeria?',
    a: 'Bank transfer deposits work with Nigerian bank accounts. Crypto deposits and swaps work from anywhere in the world.',
  },
  {
    q: 'Which coins can I deposit?',
    a: 'Bitcoin, Ethereum, USDT, USDC, BNB, Solana and Tron. You can swap any of them to Naira from the Wallet tab.',
  },
]

function Hero() {
  return (
    <section className="px-2.5 pt-2 sm:px-4">
      <div className="relative isolate overflow-hidden rounded-4xl bg-deep text-concrete ring-1 ring-golden-dream/15 sm:rounded-[2.75rem]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="home-motion absolute -top-40 -left-32 size-140 rounded-full bg-golden-dream/18 blur-[110px]" style={{ animation: 'home-drift 18s ease-in-out infinite' }} />
          <div className="home-motion absolute top-1/3 -right-40 size-160 rounded-full bg-everglade blur-[90px]" style={{ animation: 'home-drift 24s ease-in-out -6s infinite reverse' }} />
          <div className="absolute inset-0 bg-grain opacity-[0.07] mix-blend-overlay" />
          <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-golden-dream/50 to-transparent" />
        </div>
        <Bubbles className="-z-10" />

        <div className="wrap relative z-10 pt-16 text-center sm:pt-20 lg:pt-24">
          <p className="mx-auto inline-flex items-center gap-2.5 rounded-full bg-concrete/8 py-2 pr-4 pl-3.5 text-[12.5px] font-medium text-concrete/85 ring-1 ring-concrete/15 backdrop-blur motion-safe:animate-fade-up">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-golden-dream" />
            Gift cards and crypto, paid out in Naira
          </p>

          <h1 className="headline mx-auto mt-8 max-w-5xl text-[2.7rem] leading-[1.02] text-concrete motion-safe:animate-fade-up [animation-delay:80ms] sm:text-6xl lg:text-[5.4rem]">
            Sell gift cards and crypto,{' '}
            <span className="bg-linear-to-r from-golden-dream via-[#f7e27a] to-golden-dream bg-clip-text text-transparent">get paid in Naira.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-[16.5px] leading-relaxed text-concrete/70 motion-safe:animate-fade-up [animation-delay:160ms] sm:text-[18px]">
            Trade your gift cards and crypto at clear rates, then withdraw the Naira to your own bank account. Use your
            balance for eSIMs, virtual numbers and digital accounts, and earn when the people you invite trade too.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 motion-safe:animate-fade-up [animation-delay:240ms]">
            <SiteButton href="#download" size="lg">Get the app</SiteButton>
            <SiteButton href="#services" variant="light" size="lg">See what it does</SiteButton>
          </div>
        </div>

        <div className="mt-14 motion-safe:animate-fade-up [animation-delay:320ms] sm:mt-16">
          <OrbitStage />
        </div>

        <dl className="relative grid grid-cols-2 border-t border-concrete/10 bg-deep/60 backdrop-blur-md lg:grid-cols-4">
          {FACTS.map((fact, index) => (
            <div
              key={fact.label}
              className={`px-6 py-7 sm:px-10 ${index % 2 ? 'border-l border-concrete/10' : ''} ${index > 1 ? 'border-t border-concrete/10 lg:border-t-0' : ''} ${index === 2 ? 'lg:border-l' : ''}`}
            >
              <dt className="headline text-[2.2rem] text-golden-dream sm:text-[2.6rem]">{fact.value}</dt>
              <dd className="mt-1 text-[13px] text-concrete/60">{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Manifesto() {
  return (
    <section className="wrap py-20 sm:py-28 lg:py-32">
      <Reveal className="grid gap-10 lg:grid-cols-[12rem_1fr] lg:gap-16">
        <p className={`${LABEL} pt-2 text-primary dark:text-accent`}>Why we built it</p>
        <div className="max-w-3xl">
          <p className="text-[1.3rem] leading-[1.45] font-semibold tracking-tight text-content sm:text-[1.6rem] lg:text-[1.85rem]">
            Turning a gift card or a little crypto into Naira should not mean chasing traders, waiting on replies or guessing
            the rate.
          </p>
          <p className="mt-6 border-l-2 border-accent pl-5 text-[1.1rem] leading-relaxed font-semibold text-primary sm:text-[1.25rem] dark:text-accent">
            Bittrixpay shows you the rate, pays you in Naira and sends it to your bank.
          </p>
          <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-muted">
            And when you would rather spend than withdraw, the same balance pays for eSIMs, virtual numbers, digital accounts and everyday bills.
          </p>
        </div>
      </Reveal>
    </section>
  )
}

function IndexVisual({ row }) {
  if (row.code) {
    return (
      <span className="rounded-xl bg-card px-3.5 py-2 font-mono text-[15px] font-semibold tracking-[0.3em] text-content ring-1 ring-line transition-colors duration-500 group-hover:bg-concrete/10 group-hover:text-concrete group-hover:ring-concrete/20">
        {row.code}
      </span>
    )
  }
  if (row.tags) {
    return (
      <span className="flex gap-1.5">
        {row.tags.map((tag) => (
          <span key={tag} className="rounded-full border border-line px-3 py-1 text-[12px] font-medium text-content transition-colors duration-500 group-hover:border-concrete/25 group-hover:text-concrete">
            {tag}
          </span>
        ))}
      </span>
    )
  }
  return (
    <span className="flex -space-x-2.5">
      {row.logos.map((logo) => (
        <span
          key={logo.name}
          className={`grid size-10 place-items-center overflow-hidden bg-white ring-2 ring-surface transition-shadow duration-500 group-hover:ring-deep ${row.round ? 'rounded-full' : 'rounded-xl'}`}
        >
          <img src={logo.src} alt={logo.name} loading="lazy" className={row.cover ? 'size-full object-cover' : 'size-6.5 object-contain'} />
        </span>
      ))}
    </span>
  )
}

function ServiceIndex() {
  return (
    <section id="services" className="wrap scroll-mt-24 pb-20 sm:pb-28">
      <Reveal className="flex flex-col justify-between gap-6 border-b border-line pb-10 lg:flex-row lg:items-end">
        <div>
          <p className={`${LABEL} text-primary dark:text-accent`}>The services</p>
          <h2 className="headline mt-4 text-[2.4rem] text-content sm:text-[3.2rem] lg:text-[4rem]">
            Seven services. <span className="text-primary dark:text-accent">One balance.</span>
          </h2>
        </div>
        <p className="max-w-sm text-[15.5px] leading-relaxed text-muted">
          Each one runs from the same Naira wallet, so there is nothing extra to fund and nothing new to learn.
        </p>
      </Reveal>

      <ol>
        {INDEX.map((row, index) => (
          <Reveal as="li" key={row.key} delay={index * 40}>
            <Link
              to={row.service.to}
              className="group relative isolate grid items-center gap-x-8 gap-y-4 overflow-hidden border-b border-line px-1 py-8 transition-colors duration-500 hover:text-concrete focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-6 lg:grid-cols-[4.5rem_minmax(0,1fr)_minmax(0,1.15fr)_14rem] lg:py-10 dark:focus-visible:outline-accent"
            >
              <span aria-hidden="true" className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-deep transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 motion-reduce:transition-none" />
              <span className="font-mono text-[13px] font-semibold text-muted transition-colors duration-500 group-hover:text-golden-dream">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="headline text-[1.75rem] text-content transition-colors duration-500 group-hover:text-concrete sm:text-[2.2rem]">
                {row.service.name}
              </span>
              <span className="text-[15px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-concrete/70">{row.text}</span>
              <span className="flex lg:justify-end">
                <IndexVisual row={row} />
              </span>
            </Link>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}

const TOUR_MS = 7000

function AppTour() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [still, setStill] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setStill(query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (paused || still) return
    const timer = setTimeout(() => setActive((index) => (index + 1) % TOUR.length), TOUR_MS)
    return () => clearTimeout(timer)
  }, [active, paused, still])

  const slide = TOUR[active]

  return (
    <section className="bg-card/70 py-20 sm:py-28" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <Reveal>
            <p className={`${LABEL} text-primary dark:text-accent`}>Inside the app</p>
            <h2 className="headline mt-4 text-[2.3rem] text-content sm:text-[3rem]">Designed to feel calm.</h2>
          </Reveal>

          <div role="tablist" aria-label="App screens" className="mt-10 grid grid-cols-3 gap-2">
            {TOUR.map((item, index) => (
              <button
                key={item.tab}
                type="button"
                role="tab"
                id={`tour-tab-${index}`}
                aria-selected={index === active}
                aria-controls="tour-panel"
                onClick={() => setActive(index)}
                className="group text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary dark:focus-visible:outline-accent"
              >
                <span className="relative block h-0.5 overflow-hidden rounded-full bg-line">
                  {index === active && (
                    <span
                      key={`${active}-${still}`}
                      className="home-motion absolute inset-0 origin-left bg-primary dark:bg-accent"
                      style={{ animation: still ? 'none' : `home-progress ${TOUR_MS}ms linear both`, animationPlayState: paused ? 'paused' : 'running' }}
                    />
                  )}
                </span>
                <span className={`mt-3 block text-[13.5px] font-semibold transition-colors ${index === active ? 'text-content' : 'text-muted group-hover:text-content'}`}>
                  {item.tab}
                </span>
              </button>
            ))}
          </div>

          <div id="tour-panel" role="tabpanel" aria-labelledby={`tour-tab-${active}`} key={active} className="mt-10 motion-safe:animate-fade-up">
            <h3 className="headline text-[1.9rem] text-content sm:text-[2.3rem]">{slide.title}</h3>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed text-muted">{slide.text}</p>
            <ul className="mt-7 divide-y divide-line border-y border-line">
              {slide.points.map((point) => (
                <li key={point} className="py-3.5 text-[15px] text-content">{point}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative mx-auto grid aspect-square w-full max-w-lg place-items-center">
          <div aria-hidden="true" className="absolute inset-[6%] rounded-full bg-linear-to-br from-golden-dream/45 via-golden-dream/15 to-transparent dark:from-golden-dream/25" />
          <div aria-hidden="true" className="absolute inset-0 rounded-full border border-line" />
          <div aria-hidden="true" className="absolute inset-[18%] rounded-full border border-dashed border-primary/20 dark:border-accent/25" />
          <div className="relative h-[88%] w-[42%]">
            {TOUR.map((item, index) => (
              <img
                key={item.tab}
                src={item.image}
                alt={index === active ? item.alt : ''}
                aria-hidden={index !== active}
                width="800"
                height="1727"
                loading="lazy"
                className={`absolute inset-0 m-auto w-full drop-shadow-[0_40px_50px_rgb(22_51_38/0.35)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  index === active ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-6 scale-95 opacity-0'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Chapters() {
  return (
    <section id="how-it-works" className="wrap scroll-mt-24 py-20 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className={`${LABEL} text-primary dark:text-accent`}>Getting started</p>
          <h2 className="headline mt-4 text-[2.3rem] text-content sm:text-[3rem]">
            Ready in three <span className="text-primary dark:text-accent">simple chapters.</span>
          </h2>
          <p className="mt-5 max-w-sm text-[15.5px] leading-relaxed text-muted">
            No paperwork and no branch visits. Most people are set up before their tea goes cold.
          </p>
        </Reveal>

        <ol className="space-y-4">
          {CHAPTERS.map((chapter, index) => (
            <Reveal as="li" key={chapter.title} delay={index * 90} className="relative overflow-hidden rounded-[1.75rem] border border-line bg-panel p-8 sm:p-10">
              <span
                aria-hidden="true"
                className="headline pointer-events-none absolute -top-6 right-4 text-[9rem] leading-none text-transparent [-webkit-text-stroke:1.5px_var(--border)] sm:text-[11rem]"
              >
                {index + 1}
              </span>
              <p className={`${LABEL} relative text-muted`}>Chapter {index + 1}</p>
              <h3 className="headline relative mt-4 text-[1.8rem] text-content sm:text-[2.1rem]">{chapter.title}</h3>
              <p className="relative mt-3 max-w-md text-[15.5px] leading-relaxed text-muted">{chapter.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Seal() {
  return (
    <section className="px-2.5 sm:px-4">
      <div className="relative isolate overflow-hidden rounded-4xl bg-panel ring-1 ring-line sm:rounded-[2.75rem]">
        <div aria-hidden="true" className="absolute -bottom-56 -left-40 -z-10 size-140 rounded-full bg-golden-dream/14 blur-3xl dark:bg-golden-dream/6" />
        <div className="wrap grid items-center gap-14 py-20 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="relative mx-auto grid size-72 place-items-center sm:size-88">
            <svg viewBox="0 0 200 200" aria-hidden="true" className="home-motion absolute inset-0 size-full" style={{ animation: 'home-spin 40s linear infinite' }}>
              <defs>
                <path id="seal-path" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
              </defs>
              <circle cx="100" cy="100" r="96" fill="none" stroke="var(--border)" strokeWidth="0.75" />
              <circle cx="100" cy="100" r="68" fill="none" stroke="var(--border)" strokeWidth="0.75" />
              <text className="fill-content" style={{ fontSize: 9.4, fontWeight: 600, letterSpacing: 3.1 }}>
                <textPath href="#seal-path">SEPARATE PIN &#8226; BIOMETRIC UNLOCK &#8226; SECURE STORAGE &#8226; VERIFIED LIMITS &#8226; </textPath>
              </text>
            </svg>
            <span className="grid size-28 place-items-center rounded-full bg-deep shadow-[0_24px_50px_-20px_rgb(22_51_38/0.6)] ring-1 ring-golden-dream/25 sm:size-32">
              <img src="/icon.png" alt="" className="size-14 rounded-2xl sm:size-16" />
            </span>
          </Reveal>

          <div>
            <Reveal>
              <p className={`${LABEL} text-primary dark:text-accent`}>Security</p>
              <h2 className="headline mt-4 text-[2.3rem] text-content sm:text-[3rem]">
                Guarded quietly, <span className="text-primary dark:text-accent">every single day.</span>
              </h2>
              <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-muted">
                Strong protection should not slow you down. These safeguards work in the background, every time you pay.
              </p>
            </Reveal>
            <dl className="mt-10 grid gap-x-10 sm:grid-cols-2">
              {PROTECTIONS.map((item, index) => (
                <Reveal key={item.title} delay={index * 70} className="border-t border-line py-6">
                  <dt className="text-[16px] font-semibold text-content">{item.title}</dt>
                  <dd className="mt-2 text-[14.5px] leading-relaxed text-muted">{item.text}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

const EARN = [
  {
    label: 'Referral programme',
    title: 'Invite friends, earn rewards.',
    text: 'Share your referral code from the app. When someone new signs up with it and completes a qualifying transaction, a referral reward is added to your balance.',
    points: ['Your own referral code in the app', 'Rewarded after their first qualifying transaction', 'A leaderboard of top referrers'],
  },
  {
    label: 'Ambassador programme',
    title: 'Grow with Bittrixpay.',
    text: 'For creators, community leaders and businesses. Ambassadors get a personal promo code and earn on every successful transaction from the people they bring in.',
    points: ['A fixed amount on every gift card and crypto trade', 'A share on eSIM, virtual number and digital account sales', 'A personal promo code for your audience'],
    cta: { label: 'Become an ambassador', to: '/ambassador' },
    dark: true,
  },
]

function Earn() {
  return (
    <section className="wrap py-20 sm:py-28">
      <Reveal className="max-w-2xl">
        <p className={`${LABEL} text-primary dark:text-accent`}>Earn with Bittrixpay</p>
        <h2 className="headline mt-4 text-[2.3rem] text-content sm:text-[3rem]">
          Bring people in, <span className="text-primary dark:text-accent">share in the rewards.</span>
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        {EARN.map((item, index) => (
          <Reveal
            key={item.label}
            delay={index * 100}
            className={`relative isolate flex flex-col overflow-hidden rounded-[1.75rem] p-8 sm:p-10 ${
              item.dark ? 'bg-deep text-concrete ring-1 ring-golden-dream/15' : 'border border-line bg-panel'
            }`}
          >
            {item.dark && <div aria-hidden="true" className="absolute -top-32 -right-24 -z-10 size-96 rounded-full bg-golden-dream/14 blur-3xl" />}
            <p className={`${LABEL} ${item.dark ? 'text-golden-dream' : 'text-muted'}`}>{item.label}</p>
            <h3 className={`headline mt-5 text-[1.9rem] sm:text-[2.3rem] ${item.dark ? 'text-concrete' : 'text-content'}`}>{item.title}</h3>
            <p className={`mt-4 max-w-md text-[15.5px] leading-relaxed ${item.dark ? 'text-concrete/70' : 'text-muted'}`}>{item.text}</p>
            <ul className={`mt-8 divide-y border-y ${item.dark ? 'divide-concrete/12 border-concrete/12' : 'divide-line border-line'}`}>
              {item.points.map((point) => (
                <li key={point} className={`py-3.5 text-[14.5px] ${item.dark ? 'text-concrete/90' : 'text-content'}`}>{point}</li>
              ))}
            </ul>
            {item.cta && (
              <div className="mt-8">
                <SiteButton to={item.cta.to}>{item.cta.label}</SiteButton>
              </div>
            )}
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-[13px] text-muted">
        Rewards follow the rules shown in the app and our{' '}
        <Link to="/terms-of-service" className="font-semibold text-content underline underline-offset-4">Terms of Service</Link>.
      </p>
    </section>
  )
}

function Journal() {
  const { posts } = useBlogPosts()
  const [lead, ...rest] = posts.slice(0, 3)
  if (!lead) return null
  return (
    <section className="wrap py-20 sm:py-28">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className={`${LABEL} text-primary dark:text-accent`}>The journal</p>
          <h2 className="headline mt-4 text-[2.3rem] text-content sm:text-[3rem]">Plain guides for smarter money.</h2>
        </div>
        <Link to="/blog" className="text-[14px] font-semibold text-content underline decoration-golden-dream decoration-2 underline-offset-[6px] hover:text-primary dark:hover:text-accent">
          Read every article
        </Link>
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <Link to={`/blog/${lead.slug}`} className="group block overflow-hidden rounded-[1.75rem] border border-line bg-panel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-accent">
            <div className="overflow-hidden">
              <BlogCover variant={lead.coverStyle} image={lead.coverImage} category={lead.category} className="aspect-video transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
            </div>
            <div className="p-7 sm:p-9">
              <p className="text-[12.5px] text-muted">
                {lead.category}, {lead.readingMinutes} min read
              </p>
              <h3 className="headline mt-3 text-[1.7rem] text-content transition-colors group-hover:text-primary sm:text-[2.1rem] dark:group-hover:text-accent">{lead.title}</h3>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">{lead.excerpt}</p>
            </div>
          </Link>
        </Reveal>

        <div className="flex flex-col divide-y divide-line border-y border-line">
          {rest.map((post, index) => (
            <Reveal key={post.slug} delay={index * 90} className="flex-1">
              <Link to={`/blog/${post.slug}`} className="group flex h-full flex-col justify-center py-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-accent">
                <p className="text-[12.5px] text-muted">
                  {post.category}, {formatPostDate(post.createdAt)}
                </p>
                <h3 className="headline mt-3 text-[1.45rem] text-content transition-colors group-hover:text-primary dark:group-hover:text-accent">{post.title}</h3>
                <p className="mt-2.5 line-clamp-2 text-[14.5px] leading-relaxed text-muted">{post.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Questions() {
  return (
    <section id="faq" className="wrap scroll-mt-24 pb-20 sm:pb-28">
      <Reveal className="mx-auto max-w-3xl text-center">
        <p className={`${LABEL} text-primary dark:text-accent`}>Good questions</p>
        <h2 className="headline mt-4 text-[2.3rem] text-content sm:text-[3rem]">Before you begin.</h2>
        <p className="mt-4 text-[15.5px] text-muted">
          Still curious?{' '}
          <Link to="/contact" className="font-semibold text-content underline decoration-golden-dream decoration-2 underline-offset-4">
            Talk to our team
          </Link>
          .
        </p>
      </Reveal>

      <Reveal className="mx-auto mt-12 max-w-3xl">
        {QUESTIONS.map((item) => (
          <details key={item.q} className="group border-b border-line first:border-t">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
              <span className="text-[17px] font-semibold text-content sm:text-[18px]">{item.q}</span>
              <span aria-hidden="true" className="relative grid size-9 shrink-0 place-items-center rounded-full border border-line transition-colors group-open:border-transparent group-open:bg-golden-dream">
                <span className="absolute h-px w-3.5 bg-content group-open:bg-everglade" />
                <span className="absolute h-3.5 w-px bg-content transition-transform duration-300 group-open:rotate-90 group-open:bg-everglade" />
              </span>
            </summary>
            <p className="max-w-2xl pb-7 text-[15.5px] leading-relaxed text-muted">{item.a}</p>
          </details>
        ))}
      </Reveal>
    </section>
  )
}

function Finale() {
  return (
    <section id="download" className="scroll-mt-24 px-2.5 pb-4 sm:px-4">
      <div className="relative isolate overflow-hidden rounded-4xl bg-deep px-6 py-24 text-center text-concrete ring-1 ring-golden-dream/15 sm:rounded-[2.75rem] sm:py-32">
        <div aria-hidden="true" className="home-motion absolute -top-48 left-1/2 -z-10 size-160 -translate-x-1/2 rounded-full bg-golden-dream/16 blur-[120px]" style={{ animation: 'home-drift 20s ease-in-out infinite' }} />
        <Bubbles className="-z-10" />
        <p className={`${LABEL} text-golden-dream`}>Bittrixpay for iOS and Android</p>
        <h2 className="headline mx-auto mt-6 max-w-4xl text-[2.6rem] leading-[1.05] text-concrete sm:text-6xl lg:text-[4.6rem]">
          Trade, withdraw and spend, <span className="text-golden-dream">all in one app.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-[16px] leading-relaxed text-concrete/70">
          Download Bittrixpay, sell your first gift card or convert your crypto, and see your Naira arrive.
        </p>
        <StoreBadges className="mt-10 justify-center" />
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Manifesto />
      <ServiceIndex />
      <AppTour />
      <Chapters />
      <Seal />
      <Earn />
      <Journal />
      <Questions />
      <Finale />
    </main>
  )
}
