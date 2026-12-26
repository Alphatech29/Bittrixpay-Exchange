# Bittrixpay website SEO

How search and sharing work on bittrixpay.com, what to do when you deploy, and how we build links.

## What the build does for you

Running `npm run build` produces:

- **One HTML file per page.** Each one (for example `about.html` or `blog/swap-usdt-to-naira.html`) carries that page's title, meta description, canonical URL, Open Graph and Twitter tags, and schema.org JSON-LD. Search engines and link previews on WhatsApp, X and Facebook see the right details without running JavaScript.
- **`sitemap.xml`** listing every page and every published blog post. Posts are fetched from the blog API at build time, so **rebuild and redeploy after publishing a post** to add it to the sitemap.
- **`robots.txt`** allowing all crawlers and pointing to the sitemap.
- **Preload hints** for each page's code and the main fonts, which helps Core Web Vitals.

Page titles and descriptions live in `src/constants/seo.js`. Blog posts use the SEO title and description set in the admin blog editor, falling back to the post title and excerpt.

The site address is set once, as `SITE_URL` in `src/constants/seo.js` (`https://bittrixpay.com`). If the live site uses `www.bittrixpay.com`, change it there.

## Deploying: settings the host must have

On cPanel (Apache) the `.htaccess` file in `public/` already does items 1 to 4, and [DEPLOY.md](DEPLOY.md) shows how pushes to GitHub deploy the site. The list below is for any other host.

1. **Serve the generated HTML files at clean URLs.** `/about` must serve `about.html`, and `/blog/some-post` must serve `blog/some-post.html`. Netlify and Cloudflare Pages do this by default. On Vercel set `"cleanUrls": true`. On Apache or cPanel, add a rewrite that tries `%{REQUEST_URI}.html` before falling back to `index.html`.
2. **Fall back to `index.html`** for any other path, so the app can show its own not-found page.
3. **Force HTTPS with a 301 redirect** from `http://` to `https://`, and send this header on every response:
   `Strict-Transport-Security: max-age=31536000; includeSubDomains`
   The page already redirects to HTTPS in the browser as a safety net, but only the server can do it before anything loads.
4. **Pick one host name.** Redirect `www.bittrixpay.com` to `bittrixpay.com` with a 301, or the other way round. The choice must match `SITE_URL`.
5. **Add the live site's origin to the backend's allowed origins** (`ADMIN_PANEL_ORIGIN`), or the settings, blog and rates requests will fail.

## Google Search Console

1. Open [search.google.com/search-console](https://search.google.com/search-console) and add a **Domain** property for `bittrixpay.com`.
2. Verify with the **DNS TXT record** Google gives you. This covers http, https, www and every subdomain, and needs no code.
3. If you choose the **HTML tag** method instead, copy only the `content` value of the tag and set it as `VITE_GOOGLE_SITE_VERIFICATION` in the build environment, then rebuild. The build adds the tag to every page.
4. After verifying, go to **Sitemaps** and submit `https://bittrixpay.com/sitemap.xml`.
5. Use **URL Inspection** on the home page and two service pages and request indexing.
6. Check **Page indexing** and **Core Web Vitals** weekly for the first month.

Do the same in [Bing Webmaster Tools](https://www.bing.com/webmasters). It can import the property straight from Search Console.

## Backlink strategy

Search engines treat links from relevant, trusted sites as votes. The aim is a steady flow of genuine links from Nigerian finance, tech and lifestyle sites, never bought links or link farms. Those can get the site penalised.

### Foundations (month 1)

- **Business profiles.** Create or complete a Google Business Profile, plus LinkedIn, Crunchbase, X, Facebook, Instagram, TikTok and YouTube pages, each linking to bittrixpay.com. Use the same name, description and address everywhere. Then put the real profile links in admin settings so the footer shows them.
- **App store listings.** Once the app is live, link the App Store and Google Play listings to bittrixpay.com.
- **Nigerian business directories.** VConnect, BusinessList.com.ng, Nigeria Galleria and the CAC public search listing where available.
- **Startup and product directories.** Product Hunt launch, BetaList, and African startup lists such as Disrupt Africa's and Techpoint's databases.

### Content people want to link to (ongoing)

- **Linkable guides.** Publish two posts a month that answer real searches: current gift card rates explained, how to spot a fake gift card, USDT network fees compared, eSIM coverage by country, electricity tariff bands explained. Each should link to the matching service page.
- **Data pieces.** A quarterly "gift card and crypto trends in Nigeria" report built from anonymised, aggregated app data. Journalists and bloggers cite data, and citations come with links.
- **Free tools.** A gift card rate calculator or an electricity units estimator on the site attracts links from forums and blogs on its own.

### Outreach (from month 2)

- **Tech and finance press.** Pitch launch news, data reports and founder stories to Techpoint Africa, TechCabal, Techeconomy, Nairametrics and BusinessDay tech. Keep a simple sheet of contacts, pitches sent and outcomes.
- **Guest articles.** Offer genuinely useful articles on digital safety, freelancing payments and travel connectivity to Nigerian personal finance and tech blogs, with one natural link back.
- **Ambassadors and creators.** Ambassadors and partner creators link to bittrixpay.com or the relevant service page from their bios, YouTube descriptions and blog reviews. This is the programme's built-in link source.
- **Communities.** Answer questions helpfully on Nairaland, Reddit (r/Nigeria) and relevant Telegram and Facebook groups, linking to a guide only when it genuinely answers the question.
- **Unlinked mentions.** Set a Google Alert for "Bittrixpay". When a site mentions the brand without a link, politely ask them to add one.
- **Partners.** Ask gift card, eSIM and bill payment partners to list Bittrixpay on their partner or "where to buy" pages.

### What to measure

- Referring domains and new links each month (Search Console's **Links** report, or Ahrefs Webmaster Tools, which is free for your own site).
- Organic clicks and positions for target terms such as "sell gift cards in Nigeria", "sell USDT to Naira", "buy eSIM Nigeria" and "pay IKEDC bill online".
- Aim for 5 to 10 new quality referring domains a month in the first six months.
