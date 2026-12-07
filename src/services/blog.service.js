import { safeUrl } from '../utils/safeUrl'
import { safeArticleHtml } from '../utils/safeHtml'

const PUBLIC_URL = `${import.meta.env.VITE_ADMIN_API_URL}/public-api/v1`
const TIMEOUT_MS = 10000
const COVER_STYLES = ['rings', 'bars', 'grid']

const text = (value) => (typeof value === 'string' ? value : '')

// keeps only the expected fields from the server
function cleanSummary(post) {
  const cover = safeUrl(post?.coverImage)
  return {
    slug: text(post?.slug),
    title: text(post?.title),
    excerpt: text(post?.excerpt),
    category: text(post?.category),
    coverImage: cover && cover.startsWith('https://') ? cover : null,
    coverStyle: COVER_STYLES.includes(post?.coverStyle) ? post.coverStyle : 'rings',
    authorName: text(post?.authorName) || null,
    service: text(post?.service) || null,
    createdAt: text(post?.createdAt),
    readingMinutes: Number(post?.readingMinutes) || 2,
    isFeatured: Boolean(post?.isFeatured),
  }
}

async function getJson(path, signal) {
  const timeout = AbortSignal.timeout(TIMEOUT_MS)
  const response = await fetch(`${PUBLIC_URL}${path}`, {
    credentials: 'omit',
    headers: { Accept: 'application/json' },
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  })
  if (response.status === 404) {
    const error = new Error('Not found')
    error.notFound = true
    throw error
  }
  if (!response.ok) throw new Error('Could not load the blog')
  const body = await response.json()
  return body.data ?? body
}

export async function getBlogPosts(signal) {
  const data = await getJson('/blog', signal)
  return {
    posts: (data?.posts ?? []).map(cleanSummary),
    categories: (data?.categories ?? []).map((item) => ({ name: text(item?.name), count: Number(item?.count) || 0 })),
  }
}

export async function getBlogPost(slug, signal) {
  const data = await getJson(`/blog/${encodeURIComponent(slug)}`, signal)
  return {
    ...cleanSummary(data),
    body: safeArticleHtml(data?.body),
    headings: (data?.headings ?? []).map((item) => ({ id: text(item?.id), text: text(item?.text) })),
    seoTitle: text(data?.seoTitle) || null,
    seoDescription: text(data?.seoDescription) || null,
    newer: data?.newer ? cleanSummary(data.newer) : null,
    older: data?.older ? cleanSummary(data.older) : null,
    related: (data?.related ?? []).map(cleanSummary),
  }
}
