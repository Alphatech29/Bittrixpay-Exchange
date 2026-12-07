import { SITE } from '../constants/site.js'
import { SITE_URL } from '../constants/seo.js'

// The head tags for one page as plain data, so the build and the browser render the same thing
function headTags(meta) {
  const image = `${SITE_URL}${meta.image.path}`
  const tags = [
    ['meta', { name: 'description', content: meta.description }],
    meta.canonical && ['link', { rel: 'canonical', href: meta.canonical }],
    ['meta', { property: 'og:site_name', content: SITE.name }],
    ['meta', { property: 'og:locale', content: 'en_NG' }],
    ['meta', { property: 'og:type', content: meta.type ?? 'website' }],
    ['meta', { property: 'og:title', content: meta.title }],
    ['meta', { property: 'og:description', content: meta.description }],
    meta.canonical && ['meta', { property: 'og:url', content: meta.canonical }],
    ['meta', { property: 'og:image', content: image }],
    ['meta', { property: 'og:image:width', content: String(meta.image.width) }],
    ['meta', { property: 'og:image:height', content: String(meta.image.height) }],
    ['meta', { property: 'og:image:alt', content: meta.image.alt }],
    meta.published && ['meta', { property: 'article:published_time', content: meta.published }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: meta.title }],
    ['meta', { name: 'twitter:description', content: meta.description }],
    ['meta', { name: 'twitter:image', content: image }],
    ['meta', { name: 'twitter:image:alt', content: meta.image.alt }],
  ]
  return tags.filter(Boolean)
}

// Keeps a closing script tag inside the data from ending the script early
const jsonLdText = (data) => JSON.stringify(data).replace(/</g, '\\u003c')

const escapeHtml = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function headHtml(meta) {
  const lines = [`<title>${escapeHtml(meta.title)}</title>`]
  for (const [tag, attrs] of headTags(meta)) {
    const attrText = Object.entries(attrs)
      .map(([key, value]) => `${key}="${escapeHtml(value)}"`)
      .join(' ')
    lines.push(`<${tag} data-seo ${attrText} />`)
  }
  if (meta.jsonLd) lines.push(`<script data-seo type="application/ld+json">${jsonLdText(meta.jsonLd)}</script>`)
  return lines.join('\n    ')
}

// Swaps the previous page's tags for this page's after a client-side navigation
export function applyHead(meta) {
  document.title = meta.title
  document.head.querySelectorAll('[data-seo]').forEach((node) => node.remove())
  const fragment = document.createDocumentFragment()
  for (const [tag, attrs] of headTags(meta)) {
    const node = document.createElement(tag)
    node.setAttribute('data-seo', '')
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value)
    fragment.append(node)
  }
  if (meta.jsonLd) {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.setAttribute('data-seo', '')
    script.textContent = jsonLdText(meta.jsonLd)
    fragment.append(script)
  }
  document.head.append(fragment)
}
