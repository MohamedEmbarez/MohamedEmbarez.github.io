# Mohamed Embarez – Personal Website

A static website with no build step. It runs on any free static host.

## Files

- `index.html` – the website
- `assets/site.js` – dark mode, resume preview, download and share
- `assets/portrait.jpg` – profile photo
- `assets/resume-page-1.png`, `assets/resume-page-2.png` – resume preview images
- `assets/Mohamed_Embarez_Resume.pdf` – the downloadable resume
- `.nojekyll` – tells GitHub Pages to serve the files as they are

## Publish on GitHub Pages (free, long term)

1. Create a free account at github.com. Your username becomes part of the address, for example `mohamedembarez`.
2. Click **New repository** and name it exactly `<your-username>.github.io`, for example `mohamedembarez.github.io`. Set it to **Public** and click **Create repository**.
3. On the new repository page, click **uploading an existing file**.
4. Drag in **everything inside this folder**: `index.html`, `README.md`, `.nojekyll` and the `assets` folder. Then click **Commit changes**.
   - If `.nojekyll` doesn't upload because it's a hidden file, skip it. The site works without it.
5. Go to **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, and click **Save**.
6. After 1–2 minutes, the site is live at `https://<your-username>.github.io`.

## Updating later

- **New resume:** replace `assets/Mohamed_Embarez_Resume.pdf` and the two `resume-page` images, keeping the same file names. In the repository, open the file, then use **Add file > Upload files** to upload the new version over it.
- **Text changes:** open `index.html` on GitHub, click the pencil icon, edit, and click **Commit changes**.

## Your own domain (optional)

1. Buy a domain such as `mohamedembarez.com` from a registrar like Namecheap, Cloudflare or GoDaddy (about $10–15 a year).
2. In the repository, go to **Settings > Pages > Custom domain**, enter the domain and click **Save**.
3. At your registrar, add these DNS records:
   - `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`
   - a `CNAME` record for `www` pointing to `<your-username>.github.io`
4. Once DNS has updated (up to 24 hours), tick **Enforce HTTPS** on the same Pages settings screen.

## After it is live

For LinkedIn and WhatsApp link previews to show your photo, edit `index.html` and change
`<meta property="og:image" content="assets/portrait.jpg">` to the full address, for example
`https://<your-username>.github.io/assets/portrait.jpg`.

## Security

- The site is static: no database, login or server code, so the main risk is someone taking over the GitHub account.
- `index.html` sets a Content Security Policy that only allows scripts from this site and fonts from Google Fonts. If you add a new outside service (for example Microsoft Clarity), its address must be added to the policy, or the browser will block it.
- Keep two-factor authentication on for GitHub, and keep Settings > Pages > Enforce HTTPS turned on.
