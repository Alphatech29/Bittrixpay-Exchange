import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import MagnifyingGlass from '~icons/ph/magnifying-glass'
import BlogCard from '../components/site/BlogCard'
import BlogCover from '../components/site/BlogCover'
import CtaBand from '../components/site/CtaBand'
import Reveal from '../components/site/Reveal'
import Section, { Eyebrow, Headline } from '../components/site/Section'
import { useBlogPosts } from '../hooks/useBlog'
import { formatPostDate } from '../utils/blogFormat'

// Large feature card on the brand panel, shown on the unfiltered listing
function Featured({ post }) {
  return (
    <Reveal>
      <Link
        to={`/blog/${post.slug}`}
        className="group relative isolate grid overflow-hidden rounded-[2rem] bg-deep text-concrete ring-1 ring-golden-dream/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:grid-cols-[1.05fr_0.95fr]"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -top-32 -left-20 -z-10 size-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
          <p className="text-[11.5px] font-semibold tracking-[0.2em] text-accent uppercase">Featured</p>
          <h2 className="headline mt-4 text-[1.9rem] text-concrete! transition-colors group-hover:text-accent! sm:text-[2.5rem]">{post.title}</h2>
          <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-concrete/70">{post.excerpt}</p>
          <p className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-concrete/60">
            <span>{post.category}</span>
            <span>{formatPostDate(post.createdAt)}</span>
            <span>{post.readingMinutes} min read</span>
          </p>
          <span className="mt-7 text-[13.5px] font-semibold text-accent">
            Read the article
            <span aria-hidden="true" className="ml-1.5 inline-block transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </span>
        </div>
        <div className="overflow-hidden">
          <BlogCover variant={post.coverStyle} image={post.coverImage} category={post.category} className="aspect-5/3 transition-transform duration-700 group-hover:scale-[1.03] lg:aspect-auto lg:h-full lg:min-h-96" />
        </div>
      </Link>
    </Reveal>
  )
}

export default function Blog() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const { posts: allPosts, categories, state } = useBlogPosts()
  const categoryNames = categories.map((item) => item.name)
  const active = categoryNames.includes(params.get('category')) ? params.get('category') : 'All'
  const featured = allPosts.find((post) => post.isFeatured) ?? allPosts[0]
  const searching = query.trim().length > 0
  const showFeatured = active === 'All' && !searching

  const posts = useMemo(() => {
    const term = query.trim().toLowerCase()
    return allPosts.filter((post) => {
      if (showFeatured && post === featured) return false
      if (active !== 'All' && post.category !== active) return false
      return !term || `${post.title} ${post.excerpt} ${post.category}`.toLowerCase().includes(term)
    })
  }, [allPosts, active, query, featured, showFeatured])

  const select = (category) => setParams(category === 'All' ? {} : { category }, { preventScrollReset: true })
  const count = (category) => (category === 'All' ? allPosts.length : (categories.find((item) => item.name === category)?.count ?? 0))

  return (
    <main>
      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-48 -left-32 size-176 rounded-full bg-accent/20 blur-3xl dark:bg-accent/8" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--border)_1px,transparent_0)] bg-size-[30px_30px] mask-[radial-gradient(ellipse_at_20%_0%,black,transparent_65%)]" />
        </div>
        <div className="wrap grid items-end gap-8 pt-10 pb-10 sm:pt-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14 lg:pt-20">
          <div className="motion-safe:animate-fade-up">
            <Eyebrow>The Bittrixpay blog</Eyebrow>
            <Headline as="h1" size="xl" accent="made simple." className="mt-4">
              Notes on money,
            </Headline>
          </div>
          <p className="max-w-md text-[16.5px] leading-relaxed text-muted motion-safe:animate-fade-up [animation-delay:120ms]">
            Practical guides on crypto, bills, eSIMs and staying secure, written to help you get more from every Naira.
          </p>
        </div>
      </section>

      {state === 'loading' && <p className="wrap py-10 text-center text-muted">Loading articles...</p>}
      {state === 'error' && (
        <p className="wrap py-10 text-center text-muted">We could not load the articles right now. Please try again shortly.</p>
      )}

      {showFeatured && featured && (
        <Section className="pt-4 sm:pt-6 lg:pt-6">
          <Featured post={featured} />
        </Section>
      )}

      <Section className={showFeatured ? 'pt-0 sm:pt-0 lg:pt-0' : 'pt-4 sm:pt-6 lg:pt-6'}>
        <div className="flex flex-col gap-4 border-b border-line pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div role="tablist" aria-label="Filter by category" className="scrollbar-quiet -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 lg:pb-0">
            {['All', ...categoryNames].map((category) => {
              const selected = category === active
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => select(category)}
                  className={`h-10 shrink-0 rounded-full px-4 text-[13.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-accent ${
                    selected ? 'bg-primary text-concrete dark:bg-accent dark:text-everglade' : 'text-muted hover:bg-card hover:text-content'
                  }`}
                >
                  {category}
                  <span className={`ml-1.5 text-[12px] font-medium ${selected ? 'opacity-70' : 'text-muted'}`}>{count(category)}</span>
                </button>
              )
            })}
          </div>

          <label className="relative block lg:w-72">
            <span className="sr-only">Search articles</span>
            <MagnifyingGlass aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles"
              className="h-10 w-full rounded-full border border-line bg-panel pr-4 pl-10 text-[13.5px] text-content placeholder:text-muted focus:border-primary focus:outline-none dark:focus:border-accent"
            />
          </label>
        </div>

        <p className="mt-6 text-[13px] text-muted">
          {showFeatured ? 'Latest articles' : `${posts.length} ${posts.length === 1 ? 'article' : 'articles'}`}
        </p>

        {state !== 'ready' ? null : posts.length === 0 ? (
          <p className="mt-6 rounded-3xl border border-dashed border-line bg-card px-6 py-14 text-center text-muted">
            No articles match your search.
          </p>
        ) : (
          <ul key={`${active}-${searching}`} className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <Reveal as="li" key={post.slug} delay={(index % 3) * 90} className="flex">
                <div className="w-full">
                  <BlogCard post={post} />
                </div>
              </Reveal>
            ))}
          </ul>
        )}
      </Section>

      <CtaBand title="Ready to put it" accent="into practice?" text="Download Bittrixpay and try these guides in your own wallet." />
    </main>
  )
}
