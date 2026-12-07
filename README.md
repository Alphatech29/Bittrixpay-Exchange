# Bittrixpay Website

Public marketing site for Bittrixpay (React, Vite, Tailwind v4).

- `npm run dev` starts the dev server
- `npm run build` creates the production build in `dist`
- `.env` needs `VITE_ADMIN_API_URL`, the backend base URL used for `/public-api/v1/settings`

The backend must allow this site origin in `ADMIN_PANEL_ORIGIN` for the settings request to work.
