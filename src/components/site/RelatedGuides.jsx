import { Link } from 'react-router'
import { useBlogPosts } from '../../hooks/useBlog'
import Reveal from './Reveal'
import Section, { SectionHead } from './Section'

// Blog guides written for one service page, hidden when the service has none
export default function RelatedGuides({ path }) {
  const { posts } = useBlogPosts()
  const guides = posts.filter((post) => post.service === path)
  if (!guides.length) return null

  return (
    <Section>
      <SectionHead eyebrow="Guides" title="Read before" accent="you start." />
      <ul className="mt-10 divide-y divide-line border-y border-line">
        {guides.map((post, index) => (
          <Reveal as="li" key={post.slug} delay={index * 80}>
            <Link
              to={`/blog/${post.slug}`}
              className="group grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary dark:focus-visible:outline-accent"
            >
              <span>
                <span className="block text-[17px] font-semibold text-content transition-colors group-hover:text-primary dark:group-hover:text-accent">
                  {post.title}
                </span>
                <span className="mt-1.5 block max-w-2xl text-[14.5px] leading-relaxed text-muted">{post.excerpt}</span>
              </span>
              <span className="text-[13px] font-semibold text-primary dark:text-accent">
                {post.readingMinutes} min read
                <span aria-hidden="true" className="ml-1.5 inline-block transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
