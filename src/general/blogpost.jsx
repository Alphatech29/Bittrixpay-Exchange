import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import FacebookLogo from '~icons/ph/facebook-logo'
import InstagramLogo from '~icons/ph/instagram-logo'
import WhatsappLogo from '~icons/ph/whatsapp-logo'
import XLogo from '~icons/ph/x-logo'
import BlogCard from '../components/site/BlogCard'
import BlogCover from '../components/site/BlogCover'
import CtaBand from '../components/site/CtaBand'
import Reveal from '../components/site/Reveal'
import Section, { SectionHead } from '../components/site/Section'
import { SERVICES } from '../constants/site'
import { useBlogPost } from '../hooks/useBlog'
import { formatPostDate } from '../utils/blogFormat'
import { applyHead } from '../utils/seoHead'
import { NOT_FOUND_META, postMeta } from '../constants/seo'
import NotFound from './notfound'

// The article body, already cleaned by the server and again in the browser
function ArticleBody({ html }) {
  return <div className="article-body" dangerouslySetInnerHTML={{ __html: html }} />
}

// Thin gold bar at the top of the page showing how far through the article you are
function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-60 h-0.5">
      <div className="h-full origin-left bg-accent" style={{ transform: `scaleX(${progress})` }} />
    </div>
  )
}

// Highlights the heading currently in view
function useActiveHeading(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!elements.length || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '-15% 0px -70% 0px' }
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [ids])

  return active
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

// Share menu with WhatsApp, Facebook, X, Instagram and copy link
function ShareMenu({ title }) {
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState('')
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false)
    }
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const url = window.location.href
  const text = encodeURIComponent(title)
  const link = encodeURIComponent(url)
  const targets = [
    { name: 'WhatsApp', Icon: WhatsappLogo, href: `https://wa.me/?text=${text}%20${link}` },
    { name: 'Facebook', Icon: FacebookLogo, href: `https://www.facebook.com/sharer/sharer.php?u=${link}` },
    { name: 'X', Icon: XLogo, href: `https://twitter.com/intent/tweet?text=${text}&url=${link}` },
  ]

  const flash = (message) => {
    setNote(message)
    setTimeout(() => setNote(''), 2600)
  }

  const copy = async () => {
    flash((await copyToClipboard(url)) ? 'Link copied' : 'Could not copy the link')
  }

  // Instagram has no web share link, so copy the link and open Instagram
  const shareInstagram = async () => {
    flash((await copyToClipboard(url)) ? 'Link copied. Paste it in Instagram.' : 'Could not copy the link')
    window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer')
  }

  const item =
    'flex h-10 w-full items-center gap-3 rounded-xl px-3 text-left text-[13.5px] font-medium text-content transition-colors hover:bg-card'

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="h-9 rounded-full bg-primary px-5 text-[12.5px] font-semibold text-concrete transition-colors hover:bg-deep dark:bg-accent dark:text-everglade dark:hover:bg-accent/90"
      >
        Share
      </button>

      {open && (
        <div role="menu" className="absolute right-0 z-30 mt-2 w-56 rounded-2xl border border-line bg-panel p-1.5 shadow-xl motion-safe:animate-fade-in">
          {targets.map(({ name, Icon, href }) => (
            <a key={name} role="menuitem" href={href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className={item}>
              <Icon aria-hidden="true" className="size-4.5" />
              {name}
            </a>
          ))}
          <button type="button" role="menuitem" onClick={shareInstagram} className={item}>
            <InstagramLogo aria-hidden="true" className="size-4.5" />
            Instagram
          </button>
          <button type="button" role="menuitem" onClick={copy} className={`${item} border-t border-line`}>
            Copy link
          </button>
          {note && (
            <p role="status" className="px-3 pt-2 pb-1 text-[12px] text-muted">
              {note}
            </p>
          )}
        </div>
      )}

    </div>
  )
}

function Contents({ headings }) {
  const ids = useMemo(() => headings.map((heading) => heading.id), [headings])
  const active = useActiveHeading(ids)

  return (
    <nav aria-label="In this article" className="sticky top-24">
      <p className="text-[11px] font-semibold tracking-[0.22em] text-primary uppercase dark:text-accent">In this article</p>
      <ul className="mt-4 space-y-1 border-l border-line">
        {headings.map((heading) => {
          const id = heading.id
          const current = id === active
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`-ml-px block border-l py-1.5 pl-4 text-[13.5px] leading-snug transition-colors ${
                  current ? 'border-primary font-semibold text-content dark:border-accent' : 'border-transparent text-muted hover:text-content'
                }`}
              >
                {heading.text}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

// Link to the article published just before or after this one
function Adjacent({ post, label }) {
  if (!post) return <div />
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group block rounded-3xl border border-line bg-panel p-6 transition-colors hover:border-primary/30 dark:hover:border-accent/40"
    >
      <p className="text-[11px] font-semibold tracking-[0.2em] text-muted uppercase">{label}</p>
      <p className="headline mt-3 text-[1.3rem] text-content transition-colors group-hover:text-primary dark:group-hover:text-accent">{post.title}</p>
    </Link>
  )
}

export default function BlogPost() {
  const { slug } = useParams()
  const { post, state } = useBlogPost(slug)

  useEffect(() => {
    if (post) applyHead(postMeta(post))
    else if (state === 'missing') applyHead(NOT_FOUND_META)
  }, [post, state])

  if (state === 'missing') return <NotFound />
  if (state === 'error') {
    return (
      <main className="wrap py-24 text-center text-muted">
        We could not load this article right now. Please try again shortly.
      </main>
    )
  }
  if (!post) return <main className="wrap py-24 text-center text-muted">Loading article...</main>

  const { headings, newer, older, related: more } = post
  const service = SERVICES.find((item) => item.to === post.service)

  return (
    <main>
      <ReadingProgress />
      <article>
        <header className="relative isolate">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-48 -right-32 size-176 rounded-full bg-accent/15 blur-3xl dark:bg-accent/6" />
          </div>
          <div className="wrap grid items-center gap-10 pt-10 pb-12 sm:pt-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14 lg:pt-16 lg:pb-16">
            <div>
              <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
                <Link to="/blog" className="transition-colors hover:text-content">Blog</Link>
                <span aria-hidden="true" className="mx-2">/</span>
                <Link to={`/blog?category=${post.category}`} className="transition-colors hover:text-content">{post.category}</Link>
              </nav>
              <h1 className="headline mt-6 text-[2.2rem] text-content sm:text-5xl lg:text-[3.3rem]">{post.title}</h1>
              <p className="mt-6 max-w-xl text-[17.5px] leading-relaxed text-muted">{post.excerpt}</p>
            </div>
            <BlogCover variant={post.coverStyle} image={post.coverImage} category={post.category} className="aspect-5/3 w-full max-w-sm rounded-3xl lg:ml-auto" />
          </div>

          <div className="wrap">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-y border-line py-5">
              <div className="flex items-center gap-3">
                <img src="/icon.png" alt="" width="36" height="36" className="size-9 rounded-xl ring-1 ring-line" />
                <div className="text-[13.5px]">
                  <p className="font-semibold text-content">{post.authorName ?? 'The Bittrixpay team'}</p>
                  <p className="text-muted">Written by our editors</p>
                </div>
              </div>
              <dl className="flex gap-8 text-[13.5px]">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-muted uppercase">Published</dt>
                  <dd className="mt-0.5 font-medium text-content">{formatPostDate(post.createdAt)}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-muted uppercase">Reading time</dt>
                  <dd className="mt-0.5 font-medium text-content">{post.readingMinutes} min</dd>
                </div>
                <div className="hidden sm:block">
                  <dt className="text-[11px] tracking-[0.16em] text-muted uppercase">Category</dt>
                  <dd className="mt-0.5 font-medium text-content">{post.category}</dd>
                </div>
              </dl>
              <div className="sm:ml-auto">
                <ShareMenu title={post.title} />
              </div>
            </div>
          </div>
        </header>

        <div className="wrap grid gap-10 py-12 lg:grid-cols-[14rem_minmax(0,40rem)] lg:justify-center lg:gap-16 lg:py-16">
          <aside className="lg:block">
            <div className="hidden lg:block">
              <Contents headings={headings} />
            </div>
            <details className="group rounded-2xl border border-line bg-panel lg:hidden">
              <summary className="flex h-12 cursor-pointer list-none items-center justify-between px-4 text-[13.5px] font-semibold text-content">
                In this article
                <span aria-hidden="true" className="text-muted transition-transform group-open:rotate-45">+</span>
              </summary>
              <ul className="space-y-1 border-t border-line px-4 py-3">
                {headings.map((heading) => (
                  <li key={heading.id}>
                    <a href={`#${heading.id}`} className="block py-1.5 text-[14px] text-muted hover:text-content">
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </aside>

          <div>
            <div className="text-[17px] leading-[1.8] text-content/80">
              <ArticleBody html={post.body} />
            </div>

            <div className="mt-14 flex items-center gap-4 rounded-3xl border border-line bg-panel p-5 sm:p-6">
              <img src="/icon.png" alt="" width="48" height="48" className="size-12 rounded-2xl ring-1 ring-line" />
              <div>
                <p className="text-[15px] font-semibold text-content">The Bittrixpay team</p>
                <p className="mt-0.5 text-[13.5px] leading-relaxed text-muted">
                  Practical guides on crypto, bills, eSIMs and security, written to help you get more from every Naira.
                </p>
              </div>
            </div>

            <div className="relative isolate mt-6 overflow-hidden rounded-3xl bg-deep p-7 text-concrete sm:p-9">
              <div aria-hidden="true" className="pointer-events-none absolute -top-20 -right-16 -z-10 size-64 rounded-full bg-accent/15 blur-3xl" />
              <p className="headline text-[1.8rem] text-concrete!">Try it in the app.</p>
              <p className="mt-2 max-w-md text-[15px] leading-relaxed text-concrete/70">
                Everything in this guide is a few taps away in the Bittrixpay app.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link
                  to="/"
                  state={{ scrollTo: 'download' }}
                  className="inline-flex h-10 items-center rounded-full bg-accent px-5 text-[13px] font-semibold text-everglade transition-transform hover:-translate-y-0.5"
                >
                  Get the app
                </Link>
                {service && (
                  <Link to={service.to} className="text-[13.5px] font-semibold text-concrete underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
                    {service.name} on Bittrixpay
                  </Link>
                )}
              </div>
            </div>

            {(newer || older) && (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Adjacent post={newer} label="Newer article" />
                <Adjacent post={older} label="Older article" />
              </div>
            )}
          </div>
        </div>
      </article>

      <Section className="pt-0 sm:pt-0 lg:pt-4">
        <SectionHead eyebrow="Keep reading" title="More from the" accent="blog." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {more.map((item, index) => (
            <Reveal key={item.slug} delay={index * 90} className="flex">
              <div className="w-full">
                <BlogCard post={item} />
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand />
    </main>
  )
}
