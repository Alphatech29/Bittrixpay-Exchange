# Bittrixpay Website

Public marketing site for Bittrixpay (React, Vite, Tailwind v4).

- `npm run dev` starts the dev server
- `npm run build` creates the production build in `dist`
- `.env` needs `VITE_ADMIN_API_URL`, the backend base URL used for the settings, blog and rates requests
- `VITE_GOOGLE_SITE_VERIFICATION` is optional and adds the Search Console tag to every page
- The build also writes one HTML file per page, `sitemap.xml` and `robots.txt`. See [docs/SEO.md](docs/SEO.md) for host settings

The backend must allow this site origin in `ADMIN_PANEL_ORIGIN` for the settings request to work.
