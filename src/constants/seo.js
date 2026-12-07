// Search and sharing details for every page, shared by the app and the build-time page generator
import { SITE } from './site.js'

export const SITE_URL = 'https://bittrixpay.com'
export const OG_IMAGE = { path: '/og-image.jpg', width: 1200, height: 630, alt: 'Bittrixpay. Gift cards and crypto, paid out in Naira.' }

const HOME_TITLE = 'Bittrixpay | Sell Gift Cards and Crypto for Naira'
const HOME_DESCRIPTION =
  'Sell gift cards and convert crypto to Naira at clear rates, then withdraw to your bank. Use your balance for eSIMs, virtual numbers, airtime, data and electricity.'

// kind marks the schema.org type: service pages also describe the service itself
export const PAGES = {
  '/': { name: 'Home', title: HOME_TITLE, description: HOME_DESCRIPTION },
  '/about': {
    name: 'About',
    kind: 'AboutPage',
    title: 'About Bittrixpay | Gift Cards and Crypto to Naira',
    description:
      'Who we are, why we built Bittrixpay and how we help people in Nigeria turn gift cards and crypto into Naira they can withdraw or spend.',
  },
  '/gift-cards': {
    name: 'Sell gift cards',
    kind: 'service',
    service: 'Gift card exchange',
    title: 'Sell Gift Cards for Naira at Live Rates | Bittrixpay',
    description:
      'Sell Amazon, Apple, Steam, Google Play and 20+ other gift cards for Naira. Check live rates, submit your card in the app and withdraw to your bank.',
  },
  '/crypto': {
    name: 'Sell crypto',
    kind: 'service',
    service: 'Cryptocurrency to Naira conversion',
    title: 'Sell Crypto for Naira: BTC, USDT, ETH and More | Bittrixpay',
    description:
      'Deposit Bitcoin, USDT, Ethereum, USDC, BNB, Solana or Tron and swap it to Naira in a few taps. See the rate first, then withdraw to your bank.',
  },
  '/esim': {
    name: 'eSIM',
    kind: 'service',
    service: 'eSIM data plans',
    title: 'eSIM Data Plans for 190+ Countries | Bittrixpay',
    description:
      'Buy local, regional and global eSIM data plans for 190+ countries. Install in seconds, top up in the app and stay online when you travel.',
  },
  '/virtual-numbers': {
    name: 'Virtual numbers',
    kind: 'service',
    service: 'Virtual phone numbers for SMS verification',
    title: 'Virtual Numbers for SMS Verification | Bittrixpay',
    description:
      'Get a temporary number from another country and receive SMS verification codes in the app. If no code arrives, your balance is refunded.',
  },
  '/digital-accounts': {
    name: 'Digital accounts',
    kind: 'service',
    service: 'Digital accounts',
    title: 'Buy Digital Accounts Online | Bittrixpay',
    description:
      'Buy social, messaging, VPN, subscription and AI accounts with your Bittrixpay balance and open the login details instantly in the app.',
  },
  '/airtime-data': {
    name: 'Airtime and data',
    kind: 'service',
    service: 'Airtime and mobile data top up',
    title: 'Buy Airtime and Data Bundles in Nigeria | Bittrixpay',
    description:
      'Top up airtime and buy data bundles for MTN, Airtel, Glo and 9mobile in seconds, paid from your Bittrixpay balance.',
  },
  '/electricity': {
    name: 'Electricity',
    kind: 'service',
    service: 'Electricity bill payment',
    title: 'Pay Electricity Bills and Buy Tokens in Nigeria | Bittrixpay',
    description:
      'Pay electricity bills for IKEDC, EKEDC, AEDC, PHED, IBEDC and other distribution companies and get your meter token in the app in seconds.',
  },
  '/ambassador': {
    name: 'Ambassador programme',
    title: 'Bittrixpay Ambassador Programme | Earn With Your Audience',
    description:
      'Become a Bittrixpay ambassador. Share your personal code, earn on every successful transaction your people make and get paid on a clear schedule.',
  },
  '/blog': {
    name: 'Blog',
    kind: 'CollectionPage',
    title: 'Bittrixpay Blog | Guides on Gift Cards, Crypto and Bills',
    description:
      'Plain guides on selling gift cards and crypto for Naira, using eSIMs and virtual numbers, paying bills and keeping your account secure.',
  },
  '/contact': {
    name: 'Contact',
    kind: 'ContactPage',
    title: 'Contact Bittrixpay | Customer Support',
    description:
      'Get help from a real person on the Bittrixpay support team, through the Help Center in the app, by email or by phone.',
  },
  '/privacy-policy': {
    name: 'Privacy Policy',
    title: 'Privacy Policy | Bittrixpay',
    description: `How ${SITE.legalName} collects, uses, shares and protects your personal data on the Bittrixpay website and app.`,
  },
  '/terms-of-service': {
    name: 'Terms of Service',
    title: 'Terms of Service | Bittrixpay',
    description:
      'The terms for using Bittrixpay, covering gift card and crypto sales, withdrawals, services, referrals and the ambassador programme.',
  },
  '/cookie-policy': {
    name: 'Cookie Policy',
    title: 'Cookie Policy | Bittrixpay',
    description:
      'What the Bittrixpay website and app store on your device, why we store it and how you can control it. We use no advertising or tracking cookies.',
  },
  '/rfi-policy': {
    name: 'Law enforcement RFIs',
    title: 'Law Enforcement RFI Guidance | Bittrixpay',
    description:
      'How law enforcement and regulatory agencies submit requests for information to Bittrixpay, and how we verify and respond to them.',
  },
}

export const NOT_FOUND_META = {
  title: 'Page not found | Bittrixpay',
  description: HOME_DESCRIPTION,
  canonical: null,
  image: OG_IMAGE,
  jsonLd: null,
}

const ORGANIZATION = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE_URL,
  logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon.png`, width: 256, height: 256 },
  description: SITE.description,
  areaServed: { '@type': 'Country', name: 'Nigeria' },
}

const WEBSITE = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE.name,
  inLanguage: 'en-NG',
  publisher: { '@id': ORGANIZATION['@id'] },
}

function breadcrumb(url, trail) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

function graph(nodes) {
  return { '@context': 'https://schema.org', '@graph': [ORGANIZATION, WEBSITE, ...nodes] }
}

function staticMeta(path, page) {
  const url = `${SITE_URL}${path}`
  const nodes = [
    {
      '@type': page.kind && page.kind !== 'service' ? page.kind : 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': WEBSITE['@id'] },
      about: { '@id': ORGANIZATION['@id'] },
      inLanguage: 'en-NG',
      ...(path !== '/' && { breadcrumb: { '@id': `${url}#breadcrumb` } }),
    },
  ]
  if (path !== '/') nodes.push(breadcrumb(url, [{ name: 'Home', path: '/' }, { name: page.name, path }]))
  if (page.kind === 'service') {
    nodes.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: page.service,
      serviceType: page.service,
      description: page.description,
      url,
      provider: { '@id': ORGANIZATION['@id'] },
      areaServed: { '@type': 'Country', name: 'Nigeria' },
    })
  }
  return { title: page.title, description: page.description, canonical: url, image: OG_IMAGE, type: 'website', jsonLd: graph(nodes) }
}

// post is an article from the blog API
export function postMeta(post) {
  const url = `${SITE_URL}/blog/${post.slug}`
  const title = `${post.seoTitle || post.title} | Bittrixpay Blog`
  const description = post.seoDescription || post.excerpt
  const nodes = [
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: post.title,
      description,
      url,
      datePublished: post.createdAt,
      dateModified: post.updatedAt ?? post.createdAt,
      articleSection: post.category,
      inLanguage: 'en-NG',
      image: `${SITE_URL}${OG_IMAGE.path}`,
      author: { '@id': ORGANIZATION['@id'] },
      publisher: { '@id': ORGANIZATION['@id'] },
      mainEntityOfPage: { '@id': `${url}#webpage` },
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      isPartOf: { '@id': WEBSITE['@id'] },
      breadcrumb: { '@id': `${url}#breadcrumb` },
    },
    breadcrumb(url, [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
  ]
  return {
    title,
    description,
    canonical: url,
    image: OG_IMAGE,
    type: 'article',
    published: post.createdAt,
    jsonLd: graph(nodes),
  }
}

// Everything the head needs for a path, or the not found details when nothing matches
export function metaFor(pathname, posts = []) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  if (PAGES[path]) return staticMeta(path, PAGES[path])
  const slug = path.startsWith('/blog/') ? path.slice(6) : null
  const post = slug && posts.find((item) => item.slug === slug)
  if (post) return postMeta(post)
  if (slug) return { ...staticMeta('/blog', PAGES['/blog']), canonical: `${SITE_URL}${path}`, jsonLd: null, pending: true }
  return NOT_FOUND_META
}

// Every indexable path with its last change date, used for the sitemap and the generated pages
export function indexablePaths(blogPosts = []) {
  const posts = blogPosts.map((post) => ({ path: `/blog/${post.slug}`, lastmod: post.updatedAt ?? post.createdAt }))
  const latestPost = posts.reduce((latest, post) => (post.lastmod > latest ? post.lastmod : latest), '')
  const pages = Object.keys(PAGES).map((path) => ({ path, lastmod: path === '/blog' ? latestPost : null }))
  return [...pages, ...posts]
}
