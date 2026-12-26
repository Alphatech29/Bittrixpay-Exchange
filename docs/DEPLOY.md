# Deploying to cPanel from GitHub

Every push to the `master` branch builds the website on GitHub and uploads it to your cPanel server. You never use File Manager.

```text
git push  ->  GitHub Actions builds the site  ->  uploads dist/ over FTPS  ->  live in about two minutes
```

The workflow is in `.github/workflows/deploy.yml`. It also runs every morning at 03:00 UTC (04:00 Lagos), so blog posts published in the admin panel reach the sitemap without anyone pushing code.

## One-time setup

### 1. Point the domain at the server

In cPanel, make sure `bittrixpay.com` (and `www.bittrixpay.com`) has DNS records pointing at the VPS. Note the **document root** of the domain. For the main domain this is normally `public_html`.

### 2. Turn on HTTPS

In cPanel open **SSL/TLS Status**, select the domain and its `www` name, and run **AutoSSL**. Wait until both show a valid certificate. The site's `.htaccess` then redirects every http visit to https.

### 3. Create a dedicated FTP account

In cPanel open **FTP Accounts** and add one:

| Field | Value |
|---|---|
| Log in | for example `deploy` (the full name becomes `deploy@bittrixpay.com`) |
| Password | a long generated one |
| Directory | the domain's document root, for example `public_html` |

Use a separate account for this. It can then only touch the website's folder and can be deleted without affecting anything else. Under **Configure FTP Client** note the **FTP server name** and the port (21).

### 4. Add the secrets in GitHub

In the GitHub repository open **Settings, Secrets and variables, Actions**.

Under **Secrets** add:

| Name | Value |
|---|---|
| `FTP_SERVER` | The FTP server name from step 3 (a host name, not `ftp://`) |
| `FTP_USERNAME` | The full FTP login, for example `deploy@bittrixpay.com` |
| `FTP_PASSWORD` | The FTP password |
| `VITE_ADMIN_API_URL` | The live backend address with `https://` and no trailing slash |
| `VITE_GOOGLE_SITE_VERIFICATION` | Optional. Only if you verify Search Console with the HTML tag method |
| `FTP_SERVER_DIR` | Optional. Leave unset when the FTP account's directory is the document root. Otherwise a path such as `/public_html/` |

Under **Variables** you can add `FTP_PROTOCOL` if the default `ftps` fails (see Troubleshooting).

### 5. Allow the website on the backend

In the backend environment, add `https://bittrixpay.com` to `ADMIN_PANEL_ORIGIN` and restart the backend. Without this the browser blocks the site's requests for settings, rates and blog posts.

### 6. Deploy

Push to `master`, or open the **Actions** tab, choose **Deploy website** and press **Run workflow**. The first run uploads everything. Later runs upload only what changed.

## Day to day

1. Change the code and push to `master`.
2. Watch the run in the **Actions** tab. A green tick means it is live.
3. Hard refresh the browser if you do not see the change straight away.

To undo a bad release, revert the commit and push. The site rebuilds from the reverted code.

## Check it after the first deploy

Open each of these and expect the result shown:

| Address | Expected |
|---|---|
| `http://bittrixpay.com` | Redirects to `https://bittrixpay.com/` |
| `https://www.bittrixpay.com` | Redirects to `https://bittrixpay.com/` |
| `https://bittrixpay.com/about` | The About page, with no `.html` in the address |
| `https://bittrixpay.com/about/` | Redirects to `/about` |
| `https://bittrixpay.com/blog` | The blog list |
| `https://bittrixpay.com/sitemap.xml` | The sitemap, listing the blog posts |
| `https://bittrixpay.com/missing.png` | A 404 |

If any of these fail, see the next section. The rules in `public/.htaccess` were written for Apache 2.4 on cPanel but have not been run against your server yet.

## Troubleshooting

| Problem | Fix |
|---|---|
| The login step fails | Check `FTP_USERNAME` is the full `user@domain` login and the password has no stray spaces. |
| Certificate or TLS error | Set `FTP_SERVER` to the host name that matches the server's certificate, usually the one cPanel shows under Configure FTP Client. As a last resort add the variable `FTP_PROTOCOL` with the value `ftp`. This sends the password unencrypted, so change the password afterwards. |
| The site shows a 500 error | The server may lack `mod_rewrite`. Ask your host to enable it, or rename `.htaccess` on the server to find out whether it is the cause. |
| Pages work on the home page but `/about` is a 404 | `.htaccess` was not uploaded or `AllowOverride` is off. Check the file exists in the document root. |
| New blog posts are missing from the sitemap | The build could not reach the API. Check `VITE_ADMIN_API_URL`, and the build log for a line starting `[seo]`. |
| Files are in the wrong folder | Set `FTP_SERVER_DIR`, for example `/public_html/`, and keep the trailing slash. |

## Safety notes

- Passwords and addresses live only in GitHub Secrets. Never put them in the code or in `.env` files that are committed.
- The upload leaves a hidden file, `.ftp-deploy-sync-state.json`, in the document root. It tracks what was uploaded and is blocked from public access by `.htaccess`. Do not delete it, or the next run will upload everything again.
- Only the built `dist/` folder is uploaded. Source code, `node_modules` and `.env` never leave GitHub.
- Anyone who can push to `master` can change the live site. Turn on branch protection in GitHub if more people join the team.
