import { Link } from 'react-router'
import cryptoImage from '../assets/about/crypto-coins.jpg'
import giftCardImage from '../assets/about/gift-card.jpg'
import heroImage from '../assets/about/hero-portrait.jpg'
import lagosImage from '../assets/about/lagos-sunset.jpg'
import principlesImage from '../assets/about/principles-portrait.jpg'
import Reveal from '../components/site/Reveal'
import SiteButton from '../components/site/SiteButton'
import StoreBadges from '../components/site/StoreBadges'
import { SERVICES } from '../constants/site'

const LABEL = 'text-[11px] font-semibold tracking-[0.24em] uppercase'

const FLOW = ['Gift cards and crypto in', 'Naira out to your bank', 'Services whenever you need them']

const WAYS_IN = [
  {
    to: '/gift-cards',
    label: 'Gift cards',
    title: 'Sell the cards you will never use.',
    text: 'Choose the card, check the live rate and submit it. Once our team approves it, the Naira is yours to withdraw.',
    steps: ['Submit', 'Reviewed', 'Credited', 'Withdrawn'],
    image: giftCardImage,
    alt: 'A hand holding a wrapped gift against warm lights',
    position: 'object-center',
  },
  {
    to: '/crypto',
    label: 'Crypto',
    title: 'Turn your coins into Naira.',
    text: 'Send crypto to your personal deposit address. Once it confirms on the chain, convert it to Naira and withdraw it.',
    steps: ['Deposit', 'Confirmed', 'Converted', 'Withdrawn'],
    image: cryptoImage,
    alt: 'Gold cryptocurrency coins on a dark surface',
    position: 'object-[30%_center]',
  },
]

const SPEND = ['esim', 'virtual-numbers', 'digital-accounts', 'airtime-data', 'electricity'].map((key) =>
  SERVICES.find((service) => service.key === key)
)

const PRINCIPLES = [
  { title: 'Clear rates, before you commit', text: 'Every gift card rate and every swap is shown before you confirm, and the rate you see when you submit is the one you get.' },
  { title: 'Every card checked by a person', text: 'Our team reviews each gift card, so honest sellers are paid fairly and fraud stays out.' },
  { title: 'Security on every withdrawal', text: 'Swaps and withdrawals need a separate four digit PIN, and limits rise only after identity verification.' },
  { title: 'Help within reach', text: 'There is a Help Center inside the app, with support one tap away whenever you need a person.' },
]

const NUMERALS = ['I', 'II', 'III', 'IV']

const REACH = [
  {
    region: 'Across Nigeria',
    points: ['Withdrawals to any Nigerian bank account', 'Airtime and data on MTN, Airtel, Glo and 9mobile', 'Electricity for twelve distribution companies'],
  },
  {
    region: 'Around the world',
    points: ['Crypto deposits from anywhere', 'eSIM data in more than 190 countries', 'Virtual numbers for services abroad'],
  },
]

function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <svg aria-hidden="true" viewBox="0 0 800 800" className="pointer-events-none absolute -top-40 -right-56 -z-10 size-[56rem] opacity-70 dark:opacity-40">
        {[380, 320, 260, 200].map((radius) => (
          <circle key={radius} cx="400" cy="400" r={radius} fill="none" stroke="var(--color-golden-dream)" strokeOpacity="0.35" strokeWidth="1" />
        ))}
      </svg>

      <div className="wrap grid items-end gap-16 pt-14 pb-20 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:pt-24 lg:pb-28">
        <div className="motion-safe:animate-fade-up">
          <p className={`${LABEL} text-primary dark:text-accent`}>About Bittrixpay</p>
          <h1 className="headline mt-6 text-[2.9rem] leading-[1.02] text-content sm:text-6xl lg:text-[5.2rem]">
            We turn what you have <span className="text-primary dark:text-accent">into what you need.</span>
          </h1>
          <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-muted sm:text-[18px]">
            Bittrixpay helps people in Nigeria sell gift cards and convert crypto to Naira, then withdraw it to their own bank
            account or spend it on the digital services they use every day.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <SiteButton to="/" state={{ scrollTo: 'download' }} size="lg">Get the app</SiteButton>
            <SiteButton to="/contact" variant="outline" size="lg">Talk to us</SiteButton>
          </div>

          <ul className="mt-14 grid max-w-xl border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-line">
            {FLOW.map((item, index) => (
              <li key={item} className={`py-4 text-[13px] font-medium text-content sm:px-4 sm:first:pl-0 ${index ? 'border-t border-line sm:border-t-0' : ''}`}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md motion-safe:animate-fade-up [animation-delay:150ms]">
          <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full rounded-b-[2rem] border border-golden-dream/60" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] bg-card shadow-[0_40px_80px_-40px_rgb(22_51_38/0.55)]">
            <img
              src={heroImage}
              alt="A smiling woman holding up her phone"
              width="1600"
              height="1068"
              fetchPriority="high"
              className="size-full object-cover object-[62%_center]"
            />
          </div>
          <div className="absolute -bottom-6 -left-4 w-60 rounded-2xl bg-deep/90 p-4 text-concrete shadow-[0_24px_48px_-24px_rgb(0_0_0/0.6)] ring-1 ring-golden-dream/20 backdrop-blur-md sm:-left-10">
            <p className="flex items-center gap-2 text-[12.5px] font-semibold">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-golden-dream" />
              Gift card approved
            </p>
            <p className="mt-1 pl-3.5 text-[12px] text-concrete/65">Naira on its way to your bank</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Statement() {
  return (
    <section className="relative isolate overflow-hidden bg-deep text-concrete">
      <div aria-hidden="true" className="absolute -top-40 left-1/3 -z-10 size-140 rounded-full bg-golden-dream/12 blur-[120px]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grain opacity-[0.06] mix-blend-overlay" />
      <Reveal className="wrap grid gap-10 py-20 sm:py-28 lg:grid-cols-[12rem_1fr] lg:gap-16">
        <p className={`${LABEL} pt-3 text-golden-dream`}>Who we are</p>
        <div>
          <p className="headline text-[1.9rem] leading-[1.2] sm:text-[2.6rem] lg:text-[3.2rem]">
            We are not a bank, and we are not a mobile money wallet.{' '}
            <span className="text-golden-dream">We are the bridge between the gift cards and crypto you have and the Naira and services you need.</span>
          </p>
          <p className="mt-8 max-w-xl text-[16px] leading-relaxed text-concrete/65">
            You bring the value. We give you a fair rate, a quick review and a straight path to your own bank account.
          </p>
        </div>
      </Reveal>
    </section>
  )
}

function WaysIn() {
  return (
    <section className="wrap py-20 sm:py-28">
      <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className={`${LABEL} text-primary dark:text-accent`}>What we do</p>
          <h2 className="headline mt-4 text-[2.4rem] text-content sm:text-[3.2rem]">
            Two ways in. <span className="text-primary dark:text-accent">One clear payout.</span>
          </h2>
        </div>
        <p className="max-w-sm text-[15.5px] leading-relaxed text-muted">
          Whether you start with a gift card or a coin, you end with Naira in your own bank account.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        {WAYS_IN.map((item, index) => (
          <Reveal key={item.label} delay={index * 100}>
            <Link
              to={item.to}
              className="group relative isolate flex min-h-[34rem] flex-col justify-end overflow-hidden rounded-[2rem] p-7 text-concrete focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:min-h-[38rem] sm:p-10 dark:focus-visible:outline-accent"
            >
              <img
                src={item.image}
                alt={item.alt}
                width="1600"
                height="1068"
                loading="lazy"
                className={`absolute inset-0 -z-20 size-full object-cover ${item.position} transition-transform duration-[1.2s] ease-out group-hover:scale-105`}
              />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-deep via-deep/70 to-deep/5" />
              <p className={`${LABEL} text-golden-dream`}>{item.label}</p>
              <h3 className="headline mt-4 text-[2rem] sm:text-[2.5rem]">{item.title}</h3>
              <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-concrete/75">{item.text}</p>
              <ol className="mt-8 grid grid-cols-4 gap-2">
                {item.steps.map((step, stepIndex) => (
                  <li key={step} className="border-t border-concrete/25 pt-3">
                    <span className="block font-mono text-[11px] text-golden-dream">{String(stepIndex + 1).padStart(2, '0')}</span>
                    <span className="mt-1 block text-[12.5px] font-medium text-concrete/90 sm:text-[13.5px]">{step}</span>
                  </li>
                ))}
              </ol>
              <span className="mt-8 self-start text-[14px] font-semibold underline decoration-golden-dream decoration-2 underline-offset-[6px]">
                Explore {item.label.toLowerCase()}
              </span>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-5 grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line lg:grid-cols-2">
        <div className="bg-panel p-8 sm:p-10">
          <p className={`${LABEL} text-muted`}>Spend your balance</p>
          <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-content">
            Not ready to withdraw? Use your Naira on the digital services you already pay for.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {SPEND.map((service) => (
              <li key={service.key}>
                <Link
                  to={service.to}
                  className="inline-block rounded-full border border-line px-4 py-2 text-[13px] font-medium text-content transition-colors hover:border-primary/40 hover:bg-card dark:hover:border-accent/50"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-panel p-8 sm:p-10">
          <p className={`${LABEL} text-muted`}>Earn with us</p>
          <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-content">
            Invite friends with your referral code and earn when they trade. Creators and community leaders can join the
            ambassador programme and earn on every successful transaction from the people they bring in.
          </p>
          <Link to="/ambassador" className="mt-6 inline-block text-[14px] font-semibold text-content underline decoration-golden-dream decoration-2 underline-offset-[6px]">
            Become an ambassador
          </Link>
        </div>
      </Reveal>
    </section>
  )
}

function Principles() {
  return (
    <section className="wrap pb-20 sm:pb-28">
      <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <img src={principlesImage} alt="A smiling woman holding her phone" width="1600" height="1068" loading="lazy" className="size-full object-cover object-[68%_center]" />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-deep/70 via-transparent to-transparent" />
            <p className="absolute right-7 bottom-7 left-7 headline text-[1.5rem] leading-snug text-concrete">
              &ldquo;A fair rate and a quick payout. That is the whole promise.&rdquo;
            </p>
          </div>
          <div aria-hidden="true" className="absolute -right-4 -bottom-4 -z-10 size-40 rounded-[2rem] bg-golden-dream/40" />
        </Reveal>

        <div>
          <Reveal>
            <p className={`${LABEL} text-primary dark:text-accent`}>What we stand for</p>
            <h2 className="headline mt-4 text-[2.4rem] text-content sm:text-[3.1rem]">
              Principles we <span className="text-primary dark:text-accent">will not trade.</span>
            </h2>
          </Reveal>
          <ol className="mt-10">
            {PRINCIPLES.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 70} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-line py-7 last:border-b">
                <span className="headline text-[1.6rem] text-primary/70 dark:text-accent/80">{NUMERALS[index]}</span>
                <div>
                  <h3 className="text-[17px] font-semibold text-content">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Reach() {
  return (
    <section className="px-2.5 sm:px-4">
      <Reveal className="relative isolate flex min-h-[30rem] items-end overflow-hidden rounded-[2rem] sm:min-h-[36rem] sm:rounded-[2.75rem]">
        <img src={lagosImage} alt="The Lagos skyline at sunset over the water" width="1600" height="2400" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover object-[center_62%]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-deep via-deep/45 to-deep/0" />
        <div className="wrap pb-12 text-concrete sm:pb-16">
          <p className={`${LABEL} text-golden-dream`}>Where we work</p>
          <h2 className="headline mt-4 max-w-3xl text-[2.4rem] leading-[1.05] sm:text-[3.4rem] lg:text-[4.2rem]">
            Rooted in Lagos. <span className="text-golden-dream">Open to the world.</span>
          </h2>
        </div>
      </Reveal>

      <div className="wrap grid gap-10 py-16 sm:py-20 md:grid-cols-2 md:gap-16">
        {REACH.map((area, index) => (
          <Reveal key={area.region} delay={index * 100}>
            <h3 className="headline text-[1.9rem] text-content">{area.region}</h3>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {area.points.map((point) => (
                <li key={point} className="py-4 text-[15px] text-content">{point}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Closing() {
  return (
    <section className="wrap pb-20 sm:pb-28">
      <Reveal className="relative isolate overflow-hidden rounded-[2rem] border border-line bg-panel px-6 py-16 text-center sm:px-12 sm:py-24">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-everglade via-golden-dream to-everglade" />
        <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute -bottom-48 left-1/2 -z-10 size-[34rem] -translate-x-1/2 opacity-60 dark:opacity-30">
          {[190, 150, 110].map((radius) => (
            <circle key={radius} cx="200" cy="200" r={radius} fill="none" stroke="var(--color-golden-dream)" strokeOpacity="0.5" strokeWidth="1" />
          ))}
        </svg>
        <p className={`${LABEL} text-primary dark:text-accent`}>Get started</p>
        <h2 className="headline mx-auto mt-5 max-w-2xl text-[2.4rem] text-content sm:text-[3.4rem]">
          Ready when <span className="text-primary dark:text-accent">you are.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-[15.5px] leading-relaxed text-muted">
          Download Bittrixpay, sell your first gift card or convert your crypto, and watch your Naira arrive.
        </p>
        <StoreBadges className="mt-9 justify-center" />
        <Link to="/contact" className="mt-7 inline-block text-[14px] font-semibold text-content underline decoration-golden-dream decoration-2 underline-offset-[6px]">
          Or talk to our team
        </Link>
      </Reveal>
    </section>
  )
}

export default function About() {
  return (
    <main>
      <Hero />
      <Statement />
      <WaysIn />
      <Principles />
      <Reach />
      <Closing />
    </main>
  )
}
