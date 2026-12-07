import { Link } from 'react-router'
import deskImage from '../assets/ambassador/earner-desk.webp'
import cityImage from '../assets/ambassador/lekki-aerial.webp'
import Reveal from '../components/site/Reveal'
import SiteButton from '../components/site/SiteButton'
import StoreBadges from '../components/site/StoreBadges'
import { usePublicSettings } from '../hooks/usePublicSettings'

const LABEL = 'text-[11px] font-semibold tracking-[0.26em] uppercase'

const EARNS_ON = ['Gift card sales', 'Crypto deposits', 'eSIM data', 'Virtual numbers', 'Digital accounts']

const PILLARS = [
  {
    title: 'Appointed, not automatic',
    text: 'Ambassadors are chosen by the Bittrixpay team. You apply, we get to know you, and if it is a fit we set up your ambassador account.',
  },
  {
    title: 'A code that is yours',
    text: 'You receive a personal promo code. Anyone new who enters it when they create their account is linked to you.',
  },
  {
    title: 'Earnings that keep coming',
    text: 'You are not paid once per sign up. You earn on every successful transaction the people you bring in make, for as long as you remain an active ambassador.',
  },
]

const COMPARE = [
  { point: 'Who can take part', referral: 'Every Bittrixpay user', ambassador: 'People appointed by our team' },
  { point: 'What you share', referral: 'Your referral code', ambassador: 'Your personal promo code' },
  { point: 'When you earn', referral: 'Once, when a friend completes a qualifying transaction', ambassador: 'On every successful transaction they make' },
  { point: 'Where earnings go', referral: 'Your referral rewards', ambassador: 'A separate ambassador balance' },
  { point: 'Best for', referral: 'Inviting a few friends', ambassador: 'People with a real audience or community' },
]

const JOURNEY = [
  { title: 'You receive your code', text: 'Once you are appointed, your promo code appears in the Ambassador screen of the app.' },
  { title: 'They sign up with it', text: 'New users enter your code in the sign up form. It links them to you from day one.' },
  { title: 'They trade and buy', text: 'They sell gift cards, deposit crypto and buy eSIMs, numbers or digital accounts.' },
  { title: 'You earn on each one', text: 'Every successful transaction adds an earning to your ambassador balance.' },
  { title: 'You request a payout', text: 'On a payout day, send your balance to your own bank account with your PIN.' },
]

const FIXED = [
  { name: 'Gift card sale', when: 'Paid when our team approves the card' },
  { name: 'Crypto deposit', when: 'Paid when the deposit confirms on the chain' },
]

const SHARE = [
  { name: 'eSIM data plan', when: 'Paid when the eSIM is delivered' },
  { name: 'Virtual number', when: 'Paid when the verification code arrives' },
  { name: 'Digital account', when: 'Paid when the order is completed' },
]

const PAYOUT_RULES = [
  { label: 'Your balance', text: 'Ambassador earnings sit in their own balance, apart from your normal account, so you always see exactly what the programme has paid you.' },
  { label: 'Payout days', text: 'Payouts open on a schedule set by Bittrixpay, such as any day, a weekday or a date each month. The app always shows the next payout day.' },
  { label: 'Minimum amount', text: 'Each request must meet the minimum payout amount shown in the app. A progress bar tells you how close you are.' },
  { label: 'Active month', text: 'To request a payout you need a minimum number of new sign ups with your code in the current month. The app shows your count.' },
  { label: 'Your own bank', text: 'Payouts go only to a bank account saved in your name, and every request is confirmed with your transaction PIN.' },
  { label: 'Reviewed, then sent', text: 'You can make one request a day. Our team reviews it before it is sent, and if it is declined, the amount returns to your balance.' },
]

const PROFILES = [
  { who: 'Content creators', how: 'You already explain things people trust. Show them how to sell a card or convert crypto, then share your code.' },
  { who: 'Campus leaders', how: 'Students buy data, verify accounts and trade gift cards every week. You can be the person who shows them a better way.' },
  { who: 'Community and group admins', how: 'WhatsApp groups, Telegram channels and online communities where people ask where to trade.' },
  { who: 'Gift card and crypto traders', how: 'People already come to you for advice. Send them somewhere with clear rates and fast payouts.' },
  { who: 'Small business owners', how: 'Phone shops, cafes, salons and hubs with steady foot traffic and customers who are online all day.' },
]

const DO = [
  'Explain Bittrixpay honestly: sell gift cards and crypto for Naira, withdraw to your bank, buy digital services.',
  'Share your code with people who are genuinely new to Bittrixpay.',
  'Point people to the rates in the app, which are the rates that apply.',
  'Keep your own account secure and your details up to date.',
]

const NEVER = [
  'Call Bittrixpay a bank, a savings plan, an investment or a way to double money.',
  'Create fake accounts, sign yourself up, or pay people to open accounts.',
  'Ask anyone for their password, PIN or verification codes.',
  'Spam, mislead or promise rates and payout times the app does not show.',
]

const QUESTIONS = [
  {
    q: 'How do I become an ambassador?',
    a: 'Use the apply button on this page, or email our ambassador team, to send us a short note. Tell us who you are, where your audience is and how you plan to share Bittrixpay. Our team reviews every application, and if you are a fit we set up your ambassador account and promo code.',
  },
  {
    q: 'Does it cost anything to join?',
    a: 'No. There is no fee to apply or to be an ambassador.',
  },
  {
    q: 'Is this the same as the referral programme?',
    a: 'No. Referral is open to everyone and pays a reward once a friend completes a qualifying transaction. The ambassador programme is by appointment and pays you on every successful transaction your people make. Ambassadors earn through the ambassador programme, so the referral programme is not available to them.',
  },
  {
    q: 'How much will I earn?',
    a: 'Gift card sales and crypto deposits pay a fixed Naira amount each. eSIMs, virtual numbers and digital accounts pay a share of the profit Bittrixpay makes on that order. The current amounts are set by Bittrixpay and shared with you when you are appointed.',
  },
  {
    q: 'Do I earn from my own transactions?',
    a: 'No. Earnings come only from the people who signed up with your code, never from your own trades or purchases.',
  },
  {
    q: 'For how long do I earn from someone?',
    a: 'For as long as they keep trading and buying on Bittrixpay and your ambassador account stays active. Each transaction can only ever pay one earning.',
  },
  {
    q: 'Can an earning be taken back?',
    a: 'Yes. If a transaction turns out to be fraudulent or is reversed, the earning on it can be reversed too. Accounts that break the ambassador standard can be suspended, and a suspended account stops earning.',
  },
  {
    q: 'Can I change my promo code?',
    a: 'Speak to our team. Codes are 4 to 20 letters or numbers and must be unique, so we can update yours when it makes sense.',
  },
]

// Fine concentric lines in gold, the engraved pattern used on the pass and the hero
function Guilloche({ className = '', rings = 14 }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 400" className={className} fill="none">
      {Array.from({ length: rings }, (_, index) => (
        <ellipse
          key={index}
          cx="200"
          cy="200"
          rx={40 + index * 12}
          ry={22 + index * 9}
          transform={`rotate(${index * 13} 200 200)`}
          stroke="currentColor"
          strokeWidth="0.6"
        />
      ))}
    </svg>
  )
}

// The ambassador pass: an engraved card with a promo code, tilted in 3D with a passing sheen
function Pass() {
  return (
    <div className="perspective-[1400px]">
      <div
        className="home-motion relative aspect-[1.586] w-full max-w-md overflow-hidden rounded-[1.6rem] bg-[linear-gradient(135deg,#24513a_0%,var(--color-everglade)_45%,#0f241a_100%)] p-6 shadow-[0_60px_90px_-40px_rgb(0_0_0/0.8)] ring-1 ring-golden-dream/30 sm:p-8"
        style={{ animation: 'amb-tilt 9s ease-in-out infinite', transformStyle: 'preserve-3d' }}
      >
        <Guilloche className="absolute -top-24 -right-28 size-120 text-golden-dream/20" />
        <div
          aria-hidden="true"
          className="home-motion pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent via-concrete/15 to-transparent"
          style={{ animation: 'amb-sheen 6s ease-in-out infinite' }}
        />

        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <p className={`${LABEL} text-concrete/55`}>Bittrixpay</p>
              <p className="headline mt-1 text-[1.6rem] text-golden-dream sm:text-[1.9rem]">Ambassador</p>
            </div>
            <span className="rounded-full px-3 py-1 text-[11px] font-semibold text-concrete ring-1 ring-golden-dream/40">Active</span>
          </div>

          <div>
            <p className={`${LABEL} text-concrete/55`}>Your promo code</p>
            <p className="mt-1.5 font-mono text-[1.5rem] font-semibold tracking-[0.3em] text-concrete sm:text-[1.8rem]">YOURCODE</p>
            <div className="mt-4 flex items-end justify-between border-t border-golden-dream/20 pt-3 text-[11px] text-concrete/60">
              <span>Earns on every successful transaction</span>
              <span className="font-semibold text-golden-dream">NGN</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Hero({ apply }) {
  return (
    <section className="relative isolate overflow-hidden bg-deep text-concrete">
      <Guilloche className="pointer-events-none absolute -bottom-64 -left-56 -z-10 size-224 text-golden-dream/[0.07]" rings={22} />
      <div aria-hidden="true" className="absolute top-0 right-0 -z-10 size-168 translate-x-1/3 -translate-y-1/3 rounded-full bg-golden-dream/10 blur-3xl" />

      <div className="wrap grid items-center gap-14 pt-32 pb-20 sm:pt-36 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pb-28">
        <div className="motion-safe:animate-fade-up">
          <p className={`${LABEL} text-golden-dream`}>The Bittrixpay Ambassador Programme</p>
          <h1 className="headline mt-6 text-[2.75rem] sm:text-[3.75rem] lg:text-[4.4rem]">
            People already trust you. <span className="text-golden-dream">Get paid for it.</span>
          </h1>
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-concrete/70 sm:text-[17px]">
            Bittrixpay ambassadors introduce their audience to a simple way to sell gift cards and crypto for Naira, and earn
            on every successful transaction those people make. One personal code. Earnings that keep coming.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            {apply && <SiteButton href={apply} size="lg">Apply to be an ambassador</SiteButton>}
            <SiteButton href="#how-it-works" variant="light" size="lg">See how it works</SiteButton>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-md motion-safe:animate-fade-in">
            <Pass />
          </div>
        </div>
      </div>

      <div className="border-t border-concrete/10">
        <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-3 py-6">
          <p className={`${LABEL} text-concrete/45`}>You earn on</p>
          {EARNS_ON.map((item) => (
            <span key={item} className="text-[14px] font-medium text-concrete/85">{item}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Idea() {
  return (
    <section className="bg-surface py-24 sm:py-32">
      <div className="wrap">
        <Reveal>
          <p className={`${LABEL} text-primary dark:text-accent`}>The idea</p>
          <h2 className="headline mt-6 max-w-5xl text-[1.9rem] text-content sm:text-[2.6rem] lg:text-[3rem]">
            An ambassador is a trusted voice who brings people to Bittrixpay
            <span className="text-muted"> and earns every time those people trade or buy.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {PILLARS.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 90} className="bg-panel p-7 sm:p-9">
              <p className="font-mono text-[12px] text-primary dark:text-accent">0{index + 1}</p>
              <h3 className="headline mt-8 text-[1.35rem] text-content">{pillar.title}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{pillar.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Compare() {
  return (
    <section className="bg-surface pb-24 sm:pb-32">
      <div className="wrap">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="headline max-w-xl text-[2rem] text-content sm:text-[2.6rem]">Referral or ambassador?</h2>
          <p className="max-w-md text-[15px] leading-relaxed text-muted">
            Every Bittrixpay user can refer friends. The ambassador programme goes further, for people who speak to a real
            audience.
          </p>
        </Reveal>

        <Reveal className="mt-10 overflow-hidden rounded-3xl border border-line">
          <div className="hidden grid-cols-[1fr_1.2fr_1.2fr] bg-card text-[12px] font-semibold tracking-[0.18em] text-muted uppercase sm:grid">
            <p className="p-5">&nbsp;</p>
            <p className="p-5">Referral</p>
            <p className="bg-everglade p-5 text-golden-dream">Ambassador</p>
          </div>
          {COMPARE.map((row) => (
            <div key={row.point} className="grid border-t border-line first:border-t-0 sm:grid-cols-[1fr_1.2fr_1.2fr] sm:first:border-t">
              <p className="px-5 pt-5 text-[14px] font-semibold text-content sm:py-5">{row.point}</p>
              <p className="px-5 pt-2 text-[14px] text-muted sm:py-5">
                <span className="mr-2 font-semibold text-content sm:hidden">Referral:</span>
                {row.referral}
              </p>
              <p className="px-5 pt-2 pb-5 text-[14px] text-content sm:bg-everglade/4 sm:py-5 dark:sm:bg-concrete/4">
                <span className="mr-2 font-semibold text-primary sm:hidden dark:text-accent">Ambassador:</span>
                {row.ambassador}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section id="how-it-works" className="relative isolate scroll-mt-20 overflow-hidden bg-everglade py-24 text-concrete sm:py-32">
      <div className="wrap">
        <Reveal className="max-w-2xl">
          <p className={`${LABEL} text-golden-dream`}>How it works</p>
          <h2 className="headline mt-5 text-[2.1rem] sm:text-[2.9rem]">The journey of a single code.</h2>
          <p className="mt-5 text-[15.5px] leading-relaxed text-concrete/65">
            Everything happens inside the Bittrixpay app. Your Ambassador screen shows your code, the people who joined with
            it, every earning and every payout.
          </p>
        </Reveal>

        <div className="relative mt-16">
          <svg aria-hidden="true" viewBox="0 0 1000 56" preserveAspectRatio="none" className="absolute top-0 left-0 hidden h-14 w-full lg:block">
            <path
              d="M28 28 H 990"
              pathLength="1"
              fill="none"
              stroke="var(--color-golden-dream)"
              strokeOpacity="0.55"
              strokeWidth="1.5"
              strokeDasharray="1"
              className="home-motion"
              style={{ animation: 'amb-draw 3.2s cubic-bezier(0.6,0.1,0.2,1) forwards' }}
            />
          </svg>

          <ol className="relative grid gap-10 border-l border-golden-dream/30 pl-8 lg:grid-cols-5 lg:gap-6 lg:border-l-0 lg:pl-0">
            {JOURNEY.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 120} className="relative">
                <span className="absolute top-1 left-[-2.4rem] grid size-5 place-items-center rounded-full bg-everglade ring-1 ring-golden-dream lg:static lg:mb-0 lg:size-auto lg:place-items-start lg:bg-transparent lg:ring-0">
                  <span className="size-1.5 rounded-full bg-golden-dream lg:hidden" />
                </span>
                <span className="relative hidden size-14 place-items-center rounded-full bg-everglade font-mono text-[15px] text-golden-dream ring-1 ring-golden-dream/50 lg:grid">
                  0{index + 1}
                </span>
                <h3 className="headline text-[1.2rem] lg:mt-7">{step.title}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-concrete/60">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function LedgerRows({ title, note, rows }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
        <h3 className="headline text-[1.25rem] text-content">{title}</h3>
        <p className="text-[12.5px] text-muted">{note}</p>
      </div>
      {rows.map((row) => (
        <div key={row.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-dashed border-line py-4">
          <p className="text-[15px] font-semibold text-content">{row.name}</p>
          <p className="text-[13.5px] text-muted">{row.when}</p>
        </div>
      ))}
    </div>
  )
}

function Earnings() {
  return (
    <section className="bg-surface py-24 sm:py-32">
      <div className="wrap grid items-start gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-4xl">
            <img
              src={deskImage}
              alt="A smiling young man at his laptop in a Lagos office"
              width="1200"
              height="1600"
              loading="lazy"
              className="aspect-4/5 w-full object-cover object-[30%_center]"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-deep/70 p-5 text-concrete ring-1 ring-concrete/15 backdrop-blur-md sm:inset-x-6 sm:bottom-6">
              <p className={`${LABEL} text-golden-dream`}>Your ambassador screen</p>
              <div className="mt-4 grid grid-cols-3 divide-x divide-concrete/15 text-center">
                {['Available', 'Total earned', 'Your invitees'].map((item) => (
                  <p key={item} className="px-2 text-[11.5px] font-medium text-concrete/75">{item}</p>
                ))}
              </div>
            </div>
          </div>
          <div aria-hidden="true" className="absolute -top-5 -left-5 -z-10 size-40 rounded-4xl border border-golden-dream/60" />
        </Reveal>

        <div>
          <Reveal>
            <p className={`${LABEL} text-primary dark:text-accent`}>What you earn</p>
            <h2 className="headline mt-5 text-[2.1rem] text-content sm:text-[2.8rem]">Two ways every transaction pays you.</h2>
            <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-muted">
              Each successful transaction by someone who joined with your code adds one earning to your balance. The current
              amounts are set by Bittrixpay and shared with you when you are appointed.
            </p>
          </Reveal>

          <Reveal className="mt-12 space-y-12">
            <LedgerRows title="A fixed Naira amount" note="Per transaction" rows={FIXED} />
            <LedgerRows title="A share of the profit" note="Per order" rows={SHARE} />
          </Reveal>

          <Reveal className="mt-10 rounded-2xl bg-card p-5 text-[13.5px] leading-relaxed text-muted ring-1 ring-line">
            Your own transactions never earn, and each transaction can only pay one earning. Earnings on a transaction that is
            later found to be fraudulent or reversed can be reversed too.
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Payouts() {
  return (
    <section className="border-y border-line bg-card py-24 sm:py-32">
      <div className="wrap grid gap-14 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className={`${LABEL} text-primary dark:text-accent`}>Getting paid</p>
          <h2 className="headline mt-5 text-[2.1rem] text-content sm:text-[2.6rem]">From your balance to your bank.</h2>
          <p className="mt-5 text-[15.5px] leading-relaxed text-muted">
            Payouts are simple and secure. The Payout Center in the app shows the rules in force, your progress and the next
            payout day, so there is never any guessing.
          </p>
        </Reveal>

        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
          {PAYOUT_RULES.map((rule, index) => (
            <Reveal key={rule.label} delay={(index % 2) * 90} className="bg-surface p-7">
              <p className={`${LABEL} text-primary dark:text-accent`}>{rule.label}</p>
              <p className="mt-4 text-[14.5px] leading-relaxed text-content/80">{rule.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Profiles() {
  return (
    <section className="bg-surface py-24 sm:py-32">
      <div className="wrap">
        <Reveal className="max-w-2xl">
          <p className={`${LABEL} text-primary dark:text-accent`}>Who we are looking for</p>
          <h2 className="headline mt-5 text-[2.1rem] text-content sm:text-[2.8rem]">You do not need millions of followers.</h2>
          <p className="mt-5 text-[15.5px] leading-relaxed text-muted">
            You need people who listen to you. Our best ambassadors are trusted in a room, a campus, a group chat or a market.
          </p>
        </Reveal>

        <ul className="mt-14 border-t border-line">
          {PROFILES.map((profile, index) => (
            <Reveal
              as="li"
              key={profile.who}
              delay={index * 60}
              className="group grid gap-2 border-b border-line py-7 transition-colors duration-300 sm:grid-cols-[4rem_1fr_1.3fr] sm:items-baseline sm:gap-8"
            >
              <span className="font-mono text-[13px] text-muted">0{index + 1}</span>
              <h3 className="headline text-[1.5rem] text-content transition-colors duration-300 group-hover:text-primary sm:text-[1.9rem] dark:group-hover:text-accent">
                {profile.who}
              </h3>
              <p className="text-[14.5px] leading-relaxed text-muted">{profile.how}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Standard() {
  return (
    <section className="bg-surface pb-24 sm:pb-32">
      <div className="wrap">
        <Reveal className="overflow-hidden rounded-4xl bg-deep text-concrete">
          <div className="grid lg:grid-cols-[0.9fr_1fr_1fr]">
            <div className="relative isolate overflow-hidden p-8 sm:p-10">
              <Guilloche className="absolute -right-40 -bottom-40 -z-10 size-104 text-golden-dream/10" />
              <p className={`${LABEL} text-golden-dream`}>The ambassador standard</p>
              <h2 className="headline mt-5 text-[1.9rem] sm:text-[2.3rem]">Your name is on every introduction.</h2>
              <p className="mt-5 text-[14.5px] leading-relaxed text-concrete/65">
                Bittrixpay is not a bank and not a mobile money wallet. It is where people sell gift cards and crypto for
                Naira, withdraw to their own bank and buy digital services. Say it exactly like that.
              </p>
            </div>
            <div className="border-t border-concrete/10 p-8 sm:p-10 lg:border-t-0 lg:border-l">
              <p className="text-[13px] font-semibold tracking-[0.2em] text-golden-dream uppercase">Always</p>
              <ul className="mt-6 space-y-5">
                {DO.map((item) => (
                  <li key={item} className="border-l-2 border-golden-dream/70 pl-4 text-[14.5px] leading-relaxed text-concrete/85">{item}</li>
                ))}
              </ul>
            </div>
            <div className="border-t border-concrete/10 p-8 sm:p-10 lg:border-t-0 lg:border-l">
              <p className="text-[13px] font-semibold tracking-[0.2em] text-concrete/60 uppercase">Never</p>
              <ul className="mt-6 space-y-5">
                {NEVER.map((item) => (
                  <li key={item} className="border-l-2 border-concrete/25 pl-4 text-[14.5px] leading-relaxed text-concrete/70">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
        <p className="mt-5 text-[13px] text-muted">
          Breaking the standard can lead to reversed earnings and a suspended ambassador account. A suspended account stops
          earning. Full details are in our <Link to="/terms-of-service" className="font-semibold text-content underline decoration-golden-dream decoration-2 underline-offset-4">Terms of Service</Link>.
        </p>
      </div>
    </section>
  )
}

function City() {
  return (
    <section className="relative isolate overflow-hidden">
      <img src={cityImage} alt="An aerial view of a bridge and neighbourhood in Lekki, Lagos" width="1440" height="810" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(22_51_38/0.94)_0%,rgb(22_51_38/0.75)_45%,rgb(22_51_38/0.15)_100%)]" />
      <div className="wrap py-28 text-concrete sm:py-40">
        <Reveal className="max-w-xl">
          <p className={`${LABEL} text-golden-dream`}>Start where you are</p>
          <h2 className="headline mt-5 text-[2.4rem] sm:text-[3.4rem]">Your city is your network.</h2>
          <p className="mt-6 text-[15.5px] leading-relaxed text-concrete/75">
            Every street has someone holding a gift card they will never use, a few dollars in crypto, or a trip coming up that
            needs an eSIM. You know those people. Bittrixpay gives you something genuinely useful to tell them about.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function Questions() {
  return (
    <section className="bg-surface py-24 sm:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.5fr] lg:gap-20">
        <Reveal>
          <p className={`${LABEL} text-primary dark:text-accent`}>Questions</p>
          <h2 className="headline mt-5 text-[2.1rem] text-content sm:text-[2.6rem]">Before you apply.</h2>
        </Reveal>
        <Reveal className="border-t border-line">
          {QUESTIONS.map((item) => (
            <details key={item.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[16px] font-semibold text-content [&::-webkit-details-marker]:hidden">
                {item.q}
                <span aria-hidden="true" className="relative size-3 shrink-0">
                  <span className="absolute inset-x-0 top-1/2 h-px bg-current" />
                  <span className="absolute inset-y-0 left-1/2 w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-[14.5px] leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function Apply({ apply, email }) {
  return (
    <section id="apply" className="scroll-mt-20 bg-surface pb-24 sm:pb-32">
      <div className="wrap">
        <Reveal className="relative isolate overflow-hidden rounded-4xl border border-line bg-panel p-8 sm:p-14">
          <Guilloche className="absolute -top-48 -right-48 -z-10 size-136 text-primary/10 dark:text-accent/10" />
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <p className={`${LABEL} text-primary dark:text-accent`}>Apply</p>
              <h2 className="headline mt-5 text-[2.3rem] text-content sm:text-[3.2rem]">Bring your people. We will do the rest.</h2>
              <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-muted">
                Our team reads every application personally and replies to the ones that fit the programme, usually
                with a short call to get to know you before your ambassador account is set up.
              </p>
              {email && (
                <div className="mt-8 max-w-lg border-l-2 border-accent pl-5">
                  <p className="text-[15px] leading-relaxed text-content">
                    To apply, send an email to{' '}
                    <a href={apply} className="font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-primary dark:hover:text-accent">
                      {email}
                    </a>{' '}
                    with the subject &quot;Ambassador application&quot;, and include the details in the checklist.
                  </p>
                </div>
              )}
              <p className="mt-8 text-[13px] text-muted">Not on Bittrixpay yet? Download the app and create your account first.</p>
              <StoreBadges className="mt-4" />
            </div>
            <div className="rounded-2xl bg-surface p-6 ring-1 ring-line sm:p-7">
              <p className="text-[13px] font-semibold tracking-[0.18em] text-content uppercase">Include in your note</p>
              <ol className="mt-5 space-y-3.5 text-[14px] text-muted">
                {['Your full name and city', 'Your Bittrixpay username, if you have one', 'Where your audience is and roughly how many people', 'Links to your pages or groups', 'How you plan to share Bittrixpay'].map((item, index) => (
                  <li key={item} className="flex gap-4">
                    <span className="font-mono text-[12px] text-primary dark:text-accent">0{index + 1}</span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const APPLY_BODY = [
  'Full name:',
  'City:',
  'Bittrixpay username (if any):',
  'Where my audience is and roughly how many people:',
  'Links to my pages or groups:',
  'How I plan to share Bittrixpay:',
].join('\n')

export default function Ambassador() {
  const { contact } = usePublicSettings()
  const email = contact.ambassadorEmail
  const apply = email
    ? `mailto:${email}?subject=${encodeURIComponent('Ambassador application')}&body=${encodeURIComponent(APPLY_BODY)}`
    : null

  return (
    <main>
      <Hero apply={apply} />
      <Idea />
      <Compare />
      <Journey />
      <Earnings />
      <Payouts />
      <Profiles />
      <Standard />
      <City />
      <Questions />
      <Apply apply={apply} email={email} />
    </main>
  )
}
