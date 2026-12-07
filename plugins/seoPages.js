import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { indexablePaths, metaFor, SITE_URL } from '../src/constants/seo.js'
import { headHtml } from '../src/utils/seoHead.js'

const MARKER = '<!-- seo -->'

// The page component behind each path, so its code can be preloaded with the HTML
function pageFile(route) {
  if (route === '/') return 'home.jsx'
  if (route.startsWith('/blog/')) return 'blogpost.jsx'
  return `${route.slice(1).replace(/-/g, '')}.jsx`
}

// The JS chunks a page needs on first load, minus the entry that the HTML already loads
function chunksFor(bundle, file) {
  const chunks = Object.values(bundle).filter((item) => item.type === 'chunk')
  const page = chunks.find((chunk) => chunk.facadeModuleId?.replace(/\\/g, '/').endsWith(`/src/general/${file}`))
  if (!page) return { scripts: [], styles: [] }
  const scripts = new Set()
  const styles = new Set()
  const visit = (chunk) => {
    if (!chunk || chunk.isEntry || scripts.has(chunk.fileName)) return
    scripts.add(chunk.fileName)
    chunk.viteMetadata?.importedCss?.forEach((css) => styles.add(css))
    chunk.imports.forEach((name) => visit(bundle[name]))
  }
  visit(page)
  return { scripts: [...scripts], styles: [...styles] }
}

function fontPreloads(bundle) {
  return Object.keys(bundle)
    .filter((name) => /\/(inter-latin|plus-jakarta-sans-latin)-[\w-]+\.woff2$/.test(name) && !name.includes('-ext-'))
    .map((name) => `<link rel="preload" href="/${name}" as="font" type="font/woff2" crossorigin />`)
}

function sitemap(paths) {
  const urls = paths.map(({ path: route, lastmod }) => {
    const loc = `${SITE_URL}${route}`
    return `  <url>\n    <loc>${loc}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}\n  </url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

// Published posts from the blog API, or none when it cannot be reached so the build still succeeds
async function fetchPosts(apiUrl) {
  if (!apiUrl) return []
  try {
    const response = await fetch(`${apiUrl}/public-api/v1/blog`, {
      headers: { Accept: 'application/json', 'User-Agent': 'Mozilla/5.0 (compatible; BittrixpaySiteBuild/1.0)' },
      signal: AbortSignal.timeout(15000),
    })
    if (!response.ok) throw new Error(`status ${response.status}`)
    const body = await response.json()
    const posts = (body.data ?? body)?.posts ?? []
    return posts.filter((post) => typeof post?.slug === 'string' && /^[a-z0-9-]+$/.test(post.slug))
  } catch (error) {
    console.warn(`[seo] Blog posts left out of the sitemap: ${error.message}`)
    return []
  }
}

const ROBOTS = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`

// Writes one HTML file per page with its own head, plus sitemap.xml and robots.txt
export default function seoPages({ verification, apiUrl } = {}) {
  let outDir
  return {
    name: 'bittrixpay-seo-pages',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    async writeBundle(_, bundle) {
      const template = await readFile(path.join(outDir, 'index.html'), 'utf8')
      if (!template.includes(MARKER)) throw new Error('index.html is missing the <!-- seo --> marker')
      const shared = [...fontPreloads(bundle)]
      if (verification) shared.push(`<meta name="google-site-verification" content="${verification}" />`)

      const posts = await fetchPosts(apiUrl)
      const paths = indexablePaths(posts)
      for (const { path: route } of paths) {
        const { scripts, styles } = chunksFor(bundle, pageFile(route))
        const head = [
          headHtml(metaFor(route, posts)),
          ...shared,
          ...styles.map((file) => `<link rel="stylesheet" crossorigin href="/${file}" />`),
          ...scripts.map((file) => `<link rel="modulepreload" crossorigin href="/${file}" />`),
        ].join('\n    ')
        const target = path.join(outDir, route === '/' ? 'index.html' : `${route.slice(1)}.html`)
        await mkdir(path.dirname(target), { recursive: true })
        await writeFile(target, template.replace(MARKER, head))
      }

      await writeFile(path.join(outDir, 'sitemap.xml'), sitemap(paths))
      await writeFile(path.join(outDir, 'robots.txt'), ROBOTS)
    },
  }
}
