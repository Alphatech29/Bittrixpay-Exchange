import { Link } from 'react-router'
import { formatPostDate } from '../../utils/blogFormat'
import BlogCover from './BlogCover'

// Article card: cover, category and reading time, title, short excerpt and date
export default function BlogCard({ post }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-panel transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_28px_50px_-28px_rgb(28_64_46/0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:hover:border-accent/40 dark:hover:shadow-[0_28px_50px_-28px_rgb(0_0_0/0.7)] dark:focus-visible:outline-accent"
    >
      <div className="overflow-hidden">
        <BlogCover
          variant={post.coverStyle}
          image={post.coverImage}
          category={post.category}
          className="aspect-5/3 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 text-[11.5px] font-semibold tracking-[0.14em] text-primary uppercase dark:text-accent">
          {post.category}
          <span aria-hidden="true" className="size-1 rounded-full bg-line" />
          <span className="font-medium tracking-normal text-muted normal-case">{post.readingMinutes} min read</span>
        </p>
        <h3 className="headline mt-3 text-[1.45rem] text-content transition-colors group-hover:text-primary dark:group-hover:text-accent">
          {post.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-[14.5px] leading-relaxed text-muted">{post.excerpt}</p>
        <p className="mt-auto flex items-center justify-between border-t border-line pt-4 text-[12.5px] text-muted">
          {formatPostDate(post.createdAt)}
          <span className="font-semibold text-primary dark:text-accent">
            Read
            <span aria-hidden="true" className="ml-1.5 inline-block transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </span>
        </p>
      </div>
    </Link>
  )
}
