<div align="center">

<img src="public/icon.png" alt="Bittrixpay" width="88" height="88" />

# Bittrixpay Website

**The public face of Bittrixpay.** Gift cards and crypto, paid out in Naira.

![React](https://img.shields.io/badge/React-19-1c402e?style=flat-square&logo=react&logoColor=f0d52d)
![Vite](https://img.shields.io/badge/Vite-8-1c402e?style=flat-square&logo=vite&logoColor=f0d52d)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-1c402e?style=flat-square&logo=tailwindcss&logoColor=f0d52d)
![React Router](https://img.shields.io/badge/React_Router-7-1c402e?style=flat-square&logo=reactrouter&logoColor=f0d52d)
![Status](https://img.shields.io/badge/status-private-163326?style=flat-square)

[Overview](#overview) · [Quick start](#quick-start) · [Configuration](#configuration) · [Project structure](#project-structure) · [Conventions](#conventions) · [Deploying](#building-and-deploying)

</div>

---

## Overview

This repository is the marketing and information website for [Bittrixpay](https://bittrixpay.com). It tells visitors what Bittrixpay does, shows live gift card rates and crypto prices, publishes the blog, explains the ambassador programme, and hosts the legal pages.

Bittrixpay lets people sell gift cards and convert crypto to Naira, withdraw to their own bank account, and spend their balance on eSIMs, virtual numbers, digital accounts, airtime, data and electricity. The transactions themselves happen in the mobile app. This site is where people learn about it and find the download links.

> **There is no login on this site.** It has no user accounts, no authentication and no private data. Everything it shows comes from public endpoints, and the only thing stored in a visitor's browser is their light or dark theme choice. Authentication lives in the mobile app and the backend.

### What is in it

| | |
|---|---|
| **Service pages** | Gift cards, crypto, eSIM, virtual numbers, digital accounts, airtime and data, electricity |
| **Live data** | Gift card rates from the Bittrixpay backend and coin prices from Binance's public market API |
| **Ambassador programme** | A page explaining who ambassadors are, how they earn and how to apply |
| **Blog** | Articles written in the admin panel and served by the backend |
| **Legal** | Terms of Service, Privacy Policy, Cookie Policy and the law enforcement RFI guidance note |
| **Search ready** | A separate HTML file per page with its own title, tags and schema, plus `sitemap.xml` and `robots.txt` |
| **Light and dark** | A saved theme that follows the brand palette in both modes |

## Tech stack

| Layer | Choice |
|---|---|
| UI | React 19 |
| Routing | React Router 7 (client side, every page loaded on demand) |
| Styling | Tailwind CSS v4 with brand tokens defined in `src/index.css` |
| Build | Vite 8 with a custom plugin that writes the per-page HTML, sitemap and robots file |
| Icons | `unplugin-icons` with Phosphor |
| Fonts | Inter and Plus Jakarta Sans, self-hosted (nothing is loaded from Google) |
| Safety | DOMPurify cleans blog HTML before it is shown |
| Linting | oxlint |

## Quick start

**You will need** Node.js 20.19 or newer (or 22.12+) and a running Bittrixpay backend to read data from.

```bash
# 1. Install dependencies
npm install

# 2. Create your environment file
echo "VITE_ADMIN_API_URL=http://localhost:9000" > .env

# 3. Start the dev server
npm run dev
```

Open the address Vite prints (usually `http://localhost:5173`).

Your site's address must be allowed by the backend, or the browser will block the data requests. Add it to `ADMIN_PANEL_ORIGIN` in the backend's environment and restart the backend.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Creates the production build in `dist/` |
| `npm run preview` | Serves the built `dist/` folder locally |
| `npm run lint` | Checks the code with oxlint |

## Configuration

Settings go in a `.env` file at the project root. Only variables that start with `VITE_` reach the browser.

| Variable | Required | Purpose |
|---|---|---|
| `VITE_ADMIN_API_URL` | Yes | Base URL of the Bittrixpay backend, with no trailing slash |
| `VITE_GOOGLE_SITE_VERIFICATION` | No | Search Console verification code, added to every page at build time |

### Data from the backend

The site only reads, and only from public endpoints under `/public-api/v1`.

| Endpoint | Used for |
|---|---|
| `GET /settings` | Store links, support details and social links from the admin settings, shown in the header, footer and contact page |
| `GET /giftcards/rates` | Gift card brands and rates |
| `GET /blog` | Article list and categories |
| `GET /blog/:slug` | A single article |

Anything an admin changes in settings appears on the site on the next page load. The crypto page also reads public prices straight from Binance, which needs no key.

## Project structure

```text
.
├── index.html            Page shell with a marker where each page's head is written
├── plugins/
│   └── seoPages.js       Build step: per-page HTML, sitemap.xml, robots.txt, preloads
├── docs/
│   └── SEO.md            Search setup, host settings and backlink strategy
├── public/               Files served as they are: logos, flags, share image
└── src/
    ├── main.jsx          App entry
    ├── App.jsx           Routes, lazy loading, per-page head updates
    ├── general/          One file per page
    ├── components/
    │   ├── partials/     Header and footer
    │   └── site/         Shared sections, cards, legal layout and page templates
    ├── constants/        Navigation, services, SEO details for every page
    ├── services/         Requests to the backend and to Binance
    ├── hooks/            Data hooks built on the services
    ├── utils/            Small helpers: safe HTML, safe URLs, head tags
    ├── assets/           Photos, app screenshots and font files
    ├── theme.js          Light and dark theme handling
    ├── fonts.css         Self-hosted font declarations
    └── index.css         Tailwind setup, brand tokens and motion
```

### Pages

| Path | Page |
|---|---|
| `/` | Home |
| `/gift-cards` `/crypto` `/esim` `/virtual-numbers` `/digital-accounts` `/airtime-data` `/electricity` | Services |
| `/ambassador` | Ambassador programme |
| `/about` `/contact` | Company |
| `/blog` `/blog/:slug` | Blog and articles |
| `/terms-of-service` `/privacy-policy` `/cookie-policy` `/rfi-policy` | Legal |

To add a page: create the component in `src/general/`, add a lazy route in `src/App.jsx`, add its title and description to `src/constants/seo.js`, and link to it from the navigation in `src/constants/site.js`. The build picks it up for the sitemap automatically.

## Conventions

The full rules are in [AGENTS.md](AGENTS.md). The ones that matter most:

- **Brand tokens only.** Use the colours defined in `src/index.css` (Everglade green, Golden Dream yellow, Deep, Concrete) through the semantic classes, never loose hex values.
- **Icons only where they do a job.** No decorative icons on cards and labels.
- **No em dashes** in anything a visitor can see. Use `N/A`, `None` or a hyphen for empty values.
- **Comments** are a single line above the code, at most 100 characters, and only when the code cannot explain itself.
- **Positioning.** Bittrixpay is not a bank and not a mobile money wallet. Write "balance", not "wallet", in visitor-facing copy.

## Building and deploying

```bash
npm run build
```

The `dist/` folder is a fully static site. Besides the app, the build writes:

- one HTML file per page and blog post, each with its own title, description, canonical address, share tags and structured data
- `sitemap.xml` and `robots.txt`
- preload hints for each page's code and the main fonts

Blog posts are fetched from the backend during the build, so **rebuild and redeploy after publishing a post** to add it to the sitemap.

Every push to `master` is built and uploaded to the cPanel server automatically by GitHub Actions. The setup steps are in [docs/DEPLOY.md](docs/DEPLOY.md). The `.htaccess` file in `public/` handles clean URLs, the HTTPS redirect and caching. Search Console steps are in [docs/SEO.md](docs/SEO.md).

## Related projects

Bittrixpay is made of several projects that work together:

| Project | Role |
|---|---|
| **Bittrixpay** | The mobile app for Android and iOS |
| **Bittrixpay-backend** | The API behind the app, the admin panel and this site |
| **Bittrixpay-Admin** | The admin panel, including blog and settings management |
| **Bittrixpay-public** | This website |

## More documentation

- [docs/DEPLOY.md](docs/DEPLOY.md) covers automatic deployment to cPanel from GitHub.
- [docs/SEO.md](docs/SEO.md) covers search setup and the backlink strategy.
- Full product and API documentation is being prepared separately.

## License

Private and proprietary. All rights reserved by BITTRIX TRADE AND BUSINESS SERVICES LIMITED. Bittrixpay is its trading name. This code may not be copied or redistributed without written permission.
