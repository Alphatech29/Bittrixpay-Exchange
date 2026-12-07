import { Link } from 'react-router'
import dashboardImage from '../assets/mockups/dashboard.webp'
import digitalImage from '../assets/mockups/digital.webp'
import walletImage from '../assets/mockups/wallet.webp'
import BlogCard from '../components/site/BlogCard'
import CtaBand from '../components/site/CtaBand'
import DarkPanel from '../components/site/DarkPanel'
import Faq from '../components/site/Faq'
import Reveal from '../components/site/Reveal'
import Section, { Eyebrow, Headline, SectionHead } from '../components/site/Section'
import ServiceCard from '../components/site/ServiceCard'
import SiteButton from '../components/site/SiteButton'
import { BLOG_POSTS } from '../constants/blogPosts'
import { COIN_LOGOS, DISCO_LOGOS, FLAGS, GIFT_CARD_LOGOS, HOME_FAQS, NETWORK_LOGOS, SERVICES } from '../constants/site'

const TRUST = ['Naira and crypto in one wallet', 'Separate PIN on every withdrawal', 'Biometric unlock']

const MARQUEE = [
  ...NETWORK_LOGOS.map((item) => ({ ...item, key: `n-${item.name}` })),
  ...COIN_LOGOS.map((item) => ({ ...item, key: `c-${item.name}` })),
  ...DISCO_LOGOS.slice(0, 8).map((item) => ({ ...item, key: `d-${item.name}` })),
]

const STEPS = [
  { title: 'Create your account', text: 'Sign up with your email and phone number, verify your email and set your PINs. It takes a couple of minutes.' },
  { title: 'Fund your wallet', text: 'Transfer to your dedicated bank account number, or deposit crypto to your own wallet address.' },
  { title: 'Pay for anything', text: 'Buy an eSIM, grab a number, top up airtime, pay for power or swap crypto to Naira, all from the same balance.' },
]

const SECURITY = [
  { title: 'A separate transaction PIN', text: 'Withdrawals and swaps need a 4-digit PIN that is different from your login, so an unlocked phone is not enough.' },
  { title: 'Biometric unlock and secure storage', text: 'Fingerprint or face unlock, with your session kept in secure storage on your device.' },
  { title: 'Limits that grow with verification', text: 'Verify your identity to raise your account limits when you are ready to move more.' },
  { title: 'Honest about fees', text: 'Crypto network fees apply to blockchain transactions. Local bank transfers carry no extra Bittrixpay fee.' },
]

const SHOWCASE = [
  {
    eyebrow: 'Your wallet',
    title: 'Naira and crypto,',
    accent: 'side by side.',
    text: 'See your whole balance at a glance. Deposit, withdraw, receive crypto and swap to Naira from one calm screen.',
    points: ['Deposit by bank transfer or crypto', 'Withdraw to your bank account', 'Track every coin you hold'],
    image: walletImage,
    alt: 'The Bittrixpay wallet showing crypto assets and their values',
  },
  {
    eyebrow: 'Quick actions',
    title: 'Everything you pay for,',
    accent: 'one tap away.',
    text: 'Every service has its own shortcut on the home screen, and your recent activity sits right underneath.',
    points: ['eSIM, virtual numbers and digital accounts', 'Airtime, data and electricity', 'A full history with receipts'],
    image: dashboardImage,
    alt: 'The Bittrixpay home screen with quick actions and recent activity',
    flip: true,
  },
  {
    eyebrow: 'Digital accounts',
    title: 'Ready accounts,',
    accent: 'delivered instantly.',
    text: 'Browse by category, filter by price and open your login details in the app the moment you pay.',
    points: ['Social, messaging, VPN and more', 'Priced in Naira', 'Credentials on a private screen'],
    image: digitalImage,
    alt: 'The Bittrixpay digital accounts catalogue',
  },
]

function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-56 -right-40 size-200 rounded-full bg-accent/20 blur-3xl dark:bg-accent/8" />
        <div className="absolute -bottom-40 -left-40 size-144 rounded-full bg-primary/10 blur-3xl dark:bg-concrete/5" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--border)_1px,transparent_0)] bg-size-[32px_32px] mask-[radial-gradient(ellipse_at_70%_10%,black,transparent_68%)]" />
      </div>

      <div className="wrap grid items-center gap-14 pt-10 pb-16 sm:pt-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6 lg:pt-16 lg:pb-24">
        <div className="motion-safe:animate-fade-up">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-panel/70 py-1.5 pr-4 pl-2 text-[12.5px] font-medium text-content backdrop-blur">
            <img src="/flags/ng.svg" alt="" width="20" height="20" className="size-5 rounded-full object-cover" />
            Built for Nigeria
          </p>

          <Headline as="h1" size="xl" accent="everything you pay for." className="mt-6">
            One wallet for
          </Headline>

          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted sm:text-[18px]">
            Deposit crypto and swap it to Naira. Buy eSIMs, virtual numbers and digital accounts. Pay for airtime, data
            and electricity. All from one secure app.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <SiteButton to="/" state={{ scrollTo: 'download' }} size="lg" arrow onClick={scrollToDownload}>
              Get the app
            </SiteButton>
            <SiteButton href="#services" variant="outline" size="lg">
              Explore services
            </SiteButton>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5 text-[13px] text-muted">
            {TRUST.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-sm motion-safe:animate-fade-up [animation-delay:150ms] lg:max-w-md">
          <img
            src={walletImage}
            alt=""
            aria-hidden="true"
            width="800"
            height="1727"
            className="absolute top-8 left-0 hidden w-[46%] -rotate-6 opacity-95 drop-shadow-2xl sm:block lg:left-2"
          />
          <img
            src={dashboardImage}
            alt="The Bittrixpay home screen showing balance, quick actions and recent activity"
            width="800"
            height="1727"
            fetchPriority="high"
            className="relative mx-auto w-[58%] drop-shadow-[0_40px_60px_rgb(22_51_38/0.35)] sm:mr-0 sm:ml-auto sm:w-[48%]"
          />

          <div className="absolute top-[14%] right-0 w-32 rounded-lg border border-line bg-panel/95 p-2 shadow-md backdrop-blur motion-safe:animate-float sm:right-[-2%]">
            <p className="text-[9px] font-semibold text-muted">Deposit confirmed</p>
            <p className="mt-0.5 text-[10px] font-semibold text-content">USDT credited to wallet</p>
          </div>
          <div className="absolute bottom-[12%] left-0 w-32 rounded-lg border border-line bg-panel/95 p-2 shadow-md backdrop-blur motion-safe:animate-float [animation-delay:1.8s] sm:left-[-2%]">
            <p className="text-[9px] font-semibold text-muted">Airtime delivered</p>
            <p className="mt-0.5 text-[10px] font-semibold text-content">Receipt saved to history</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// Smooth scroll to the download section when the hero button is pressed
function scrollToDownload(event) {
  const target = document.getElementById('download')
  if (!target) return
  event.preventDefault()
  target.scrollIntoView({ behavior: 'smooth' })
}

function Marquee() {
  const row = [...MARQUEE, ...MARQUEE]
  return (
    <section aria-label="Networks, coins and companies supported" className="border-y border-line bg-card/60 py-7">
      <p className="wrap mb-5 text-center text-[11px] font-semibold tracking-[0.22em] text-muted uppercase">
        Works with the networks, coins and companies you already use
      </p>
      <div className="overflow-hidden mask-[linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <ul className="flex w-max items-center gap-4 motion-safe:animate-marquee">
          {row.map((item, index) => (
            <li key={`${item.key}-${index}`} aria-hidden={index >= MARQUEE.length} className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white ring-1 ring-black/5">
              <img src={item.src} alt={index < MARQUEE.length ? item.name : ''} loading="lazy" className="size-9 object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function LogoRow({ items, round = false }) {
  return (
    <ul className="flex -space-x-2">
      {items.map((item) => (
        <li key={item.name} className={`grid size-9 place-items-center overflow-hidden bg-white ring-2 ring-panel ${round ? 'rounded-full' : 'rounded-xl'}`}>
          <img src={item.src} alt={item.name} loading="lazy" className={round ? 'size-9 object-cover' : 'size-6 object-contain'} />
        </li>
      ))}
    </ul>
  )
}

function Services() {
  const by = (key) => SERVICES.find((service) => service.key === key)
  const chip = 'rounded-full border border-line bg-card px-3 py-1 text-[12px] font-medium text-content'

  return (
    <Section id="services">
      <SectionHead eyebrow="Services" title="Seven services." accent="One balance.">
        Everything runs from the same Naira wallet, so there are no extra accounts to fund and no apps to juggle.
      </SectionHead>

      <div className="mt-12 grid gap-4 lg:grid-cols-12">
        <Reveal className="flex lg:col-span-7">
          <ServiceCard service={by('crypto')} className="w-full">
            <LogoRow items={COIN_LOGOS} round />
          </ServiceCard>
        </Reveal>
        <Reveal delay={90} className="flex lg:col-span-5">
          <ServiceCard service={by('esim')} className="w-full">
            <LogoRow items={FLAGS} round />
          </ServiceCard>
        </Reveal>
        <Reveal className="flex lg:col-span-4">
          <ServiceCard service={by('virtual-numbers')} className="w-full">
            <span className="inline-block rounded-xl bg-card px-3.5 py-2 font-mono text-[14px] font-semibold tracking-[0.25em] text-content ring-1 ring-line">482913</span>
          </ServiceCard>
        </Reveal>
        <Reveal delay={90} className="flex lg:col-span-4">
          <ServiceCard service={by('digital-accounts')} className="w-full">
            <div className="flex flex-wrap gap-2">
              {['Social', 'VPN', 'AI', 'Subscriptions'].map((name) => (
                <span key={name} className={chip}>{name}</span>
              ))}
            </div>
          </ServiceCard>
        </Reveal>
        <Reveal delay={180} className="flex lg:col-span-4">
          <ServiceCard service={by('airtime-data')} className="w-full">
            <LogoRow items={NETWORK_LOGOS} />
          </ServiceCard>
        </Reveal>
        <Reveal className="flex lg:col-span-7">
          <ServiceCard service={by('electricity')} className="w-full">
            <LogoRow items={DISCO_LOGOS.slice(0, 8)} />
          </ServiceCard>
        </Reveal>
        <Reveal delay={90} className="flex lg:col-span-5">
          <ServiceCard service={by('gift-cards')} className="w-full">
            <LogoRow items={GIFT_CARD_LOGOS} />
          </ServiceCard>
        </Reveal>
      </div>
    </Section>
  )
}

function Showcase() {
  return (
    <Section className="space-y-20 lg:space-y-28">
      {SHOWCASE.map((row) => (
        <div key={row.title} className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ${row.flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
          <Reveal>
            <Eyebrow>{row.eyebrow}</Eyebrow>
            <Headline accent={row.accent} className="mt-3.5">
              {row.title}
            </Headline>
            <p className="mt-5 max-w-md text-[16px] leading-relaxed text-muted">{row.text}</p>
            <ul className="mt-7 space-y-3">
              {row.points.map((point) => (
                <li key={point} className="flex items-center gap-3 text-[15px] text-content">
                  <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative isolate mx-auto h-80 max-w-sm overflow-hidden rounded-[2rem] border border-line bg-card px-8 pt-8 sm:h-88">
              <div aria-hidden="true" className="absolute -top-24 left-1/2 -z-10 size-96 -translate-x-1/2 rounded-full bg-accent/25 blur-3xl dark:bg-accent/10" />
              <img src={row.image} alt={row.alt} width="800" height="1727" loading="lazy" className="mx-auto w-[60%] drop-shadow-[0_30px_40px_rgb(22_51_38/0.3)]" />
            </div>
          </Reveal>
        </div>
      ))}
    </Section>
  )
}

function Steps() {
  return (
    <Section id="how-it-works">
      <SectionHead eyebrow="How it works" title="From sign up to" accent="paid in minutes." />
      <ol className="mt-12 grid border-t border-line md:grid-cols-3">
        {STEPS.map((step, index) => (
          <Reveal as="li" key={step.title} delay={index * 100} className="border-b border-line py-8 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-primary uppercase dark:text-accent">Step {index + 1}</p>
            <h3 className="headline mt-4 text-[1.9rem] text-content">{step.title}</h3>
            <p className="mt-3 max-w-xs text-[14.5px] leading-relaxed text-muted">{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

function Blog() {
  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead eyebrow="From the blog" title="Practical guides," accent="plainly written." />
        <SiteButton to="/blog" variant="outline" arrow>
          All articles
        </SiteButton>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {BLOG_POSTS.slice(0, 3).map((post, index) => (
          <Reveal key={post.slug} delay={index * 90} className="flex">
            <div className="w-full">
              <BlogCard post={post} />
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Services />
      <Showcase />
      <Steps />
      <DarkPanel
        eyebrow="Security"
        title="Protected the way"
        accent="your money deserves."
        text="Moving money should feel safe. Bittrixpay layers simple protections that work without getting in your way."
        points={SECURITY}
      />
      <Blog />
      <Section id="faq">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHead eyebrow="FAQ" title="Questions," accent="answered.">
            Cannot find what you need? <Link to="/contact" className="font-semibold text-content underline underline-offset-4">Talk to us</Link>.
          </SectionHead>
          <Reveal>
            <Faq items={HOME_FAQS} />
          </Reveal>
        </div>
      </Section>
      <CtaBand title="Your money, your crypto," accent="your everyday bills." />
    </main>
  )
}
