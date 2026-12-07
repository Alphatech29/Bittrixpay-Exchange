import { useState } from 'react'
import CtaBand from '../components/site/CtaBand'
import Faq from '../components/site/Faq'
import Reveal from '../components/site/Reveal'
import Section, { Eyebrow, Headline, SectionHead } from '../components/site/Section'
import SiteButton from '../components/site/SiteButton'
import { usePublicSettings } from '../hooks/usePublicSettings'

const TOPICS = [
  { title: 'A transaction', text: 'Deposits, swaps, withdrawals, airtime, data or electricity that did not go as expected.' },
  { title: 'Your account', text: 'Verification, limits, your transaction PIN or getting back into your wallet.' },
  { title: 'eSIM and virtual numbers', text: 'Installing an eSIM, a missing verification code or a refund after a number expires.' },
  { title: 'Partnerships and press', text: 'Business enquiries, integrations and media requests that do not need your account.' },
]

const FAQS = [
  { q: 'What is the fastest way to get help?', a: 'Open the Help Center in the app. It already knows your account, so you do not need to explain everything from scratch.' },
  { q: 'How soon will you reply?', a: 'We aim to reply to every message as quickly as we can, usually within a couple of business days.' },
  { q: 'What should I include in my message?', a: 'The email on your account, a short description of the problem and, if it is about a payment, the transaction reference shown in your history.' },
  { q: 'Will support ever ask for my PIN?', a: 'Never. No one from Bittrixpay will ask for your PIN, password or verification codes. If someone does, stop and report it.' },
]

// Copies a value and confirms for a moment
function CopyButton({ value }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="h-8 rounded-full px-3.5 text-[12px] font-semibold text-concrete/75 ring-1 ring-concrete/20 transition-colors hover:bg-concrete/10 hover:text-concrete"
    >
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

function Line({ label, value, href }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-concrete/15 py-6 first:border-t-0 first:pt-0">
      <div className="min-w-0">
        <p className="text-[11px] font-semibold tracking-[0.2em] text-accent uppercase">{label}</p>
        <a href={href} className="headline mt-2 block text-[1.5rem] break-all text-concrete! transition-colors hover:text-accent! sm:text-[1.9rem]">
          {value}
        </a>
      </div>
      <CopyButton value={value} />
    </div>
  )
}

function Desk({ email, phone, address }) {
  return (
    <div className="relative isolate overflow-hidden rounded-[2rem] bg-deep p-7 text-concrete ring-1 ring-golden-dream/15 sm:p-10">
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 -right-24 -z-10 size-96 rounded-full bg-accent/15 blur-3xl" />
      <h2 className="headline text-[1.7rem] text-concrete!">Reach the support team</h2>
      <p className="mt-2 mb-8 max-w-md text-[14.5px] leading-relaxed text-concrete/65">
        Write or call us directly. For anything about your own account, the Help Center in the app is quicker.
      </p>
      {email && <Line label="Support email" value={email} href={`mailto:${email}`} />}
      {phone && <Line label="Helpline" value={phone} href={`tel:${phone.replace(/[^\d+]/g, '')}`} />}
      {address && (
        <div className="border-t border-concrete/15 pt-6">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-accent uppercase">Office</p>
          <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-concrete/80">{address}</p>
        </div>
      )}
    </div>
  )
}

export default function Contact() {
  const { contact } = usePublicSettings()

  return (
    <main>
      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-48 -left-32 size-176 rounded-full bg-accent/20 blur-3xl dark:bg-accent/8" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--border)_1px,transparent_0)] bg-size-[30px_30px] mask-[radial-gradient(ellipse_at_30%_0%,black,transparent_65%)]" />
        </div>
        <div className="wrap pt-10 pb-10 sm:pt-14 lg:pt-20">
          <div className="max-w-3xl motion-safe:animate-fade-up">
            <Eyebrow>Contact</Eyebrow>
            <Headline as="h1" size="xl" accent="here to help." className="mt-4">
              A real person is
            </Headline>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
              Questions about your wallet, a payment or how Bittrixpay works. Choose the way that suits you and we will take it from there.
            </p>
          </div>
        </div>
      </section>

      <Section className="pt-6 sm:pt-6 lg:pt-6">
        <div className="grid items-start gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <Desk email={contact.email} phone={contact.phone} address={contact.address} />
          </Reveal>

          <Reveal delay={120} className="rounded-[2rem] border border-line bg-panel p-7 sm:p-9">
            <h2 className="headline text-[1.7rem] text-content">Fastest, inside the app</h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
              Open the Help Center and chat with support while signed in. It already knows your account, so we can help without you repeating yourself.
            </p>
            <SiteButton to="/" state={{ scrollTo: 'download' }} className="mt-6" arrow>
              Get the app
            </SiteButton>
            <p className="mt-8 border-t border-line pt-5 text-[13px] leading-relaxed text-muted">
              We aim to reply to every message as quickly as we can, usually within a couple of business days.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="What we can help with" title="Tell us what" accent="you need." />
        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
          {TOPICS.map((topic, index) => (
            <Reveal key={topic.title} delay={index * 70} className="bg-panel p-6 transition-colors duration-300 hover:bg-card sm:p-8">
              <h3 className="headline text-[1.35rem] text-content">{topic.title}</h3>
              <p className="mt-2.5 max-w-sm text-[14.5px] leading-relaxed text-muted">{topic.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHead eyebrow="Before you write" title="Quick answers" accent="to common questions." />
          <Reveal>
            <Faq items={FAQS} />
          </Reveal>
        </div>
      </Section>

      <CtaBand title="Most questions are answered" accent="fastest in the app." />
    </main>
  )
}
