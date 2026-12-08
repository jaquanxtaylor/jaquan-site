# Ja'Quan Taylor – personal site (Starfolio)

Your content lives in two files:

- `src/data/resume.tsx` – bio, work history, education, skills, contact links
- `src/data/config.ts` – site URL, SEO, colors, font size

Other files you may want to swap:

- `public/JaQuan_Taylor_Resume.pdf` – the "Resume (PDF)" button in the bottom bar
- `public/og_image.png` – the preview image shown when your link is shared (LinkedIn, Slack, iMessage)
- `public/avatar.jpg` – add a photo, then set `avatarUrl: "/avatar.jpg"` in `resume.tsx` (until then your initials show)

## Run it locally

Needs Node.js 22.12+ and pnpm (`npm install -g pnpm`).

```bash
pnpm install
pnpm dev          # open http://localhost:4321
```

## 1. Put the code on GitHub

Create an empty repository on GitHub (for example `jaquan-site`), then from this folder:

```bash
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/<your-username>/jaquan-site.git
git push -u origin main
```

## 2. Deploy on Cloudflare with automatic redeploys

1. Sign up at dash.cloudflare.com (the free plan is enough).
2. Go to **Workers & Pages** → **Create** → **Import a repository**.
3. Authorize GitHub and pick your `jaquan-site` repository.
4. Build settings:
   - Build command: `pnpm build`
   - Deploy command: `npx wrangler deploy` (the default)
5. Select **Deploy**. Your site goes live at `jaquan-taylor-site.<your-account>.workers.dev`.

From then on, every `git push` to `main` rebuilds and redeploys the site automatically.

## 3. Custom domain (optional)

1. Buy a domain such as `jaquantaylor.dev` (Cloudflare Registrar sells at cost).
2. In your Worker: **Settings** → **Domains & Routes** → **Add** → **Custom domain**.
3. Update the URL in both `src/data/config.ts` (`site.url`) and `src/data/resume.tsx` (`url`), then push.

## Notes

- The template's sample blog posts were removed, and the Blog link is off. To start a blog, add `.mdx` posts to
  `src/content/blog/` and add `{ href: "/blog", icon: Library, label: "Blog" }` to `navbar` in `resume.tsx`.
- Work descriptions are Markdown. Start a line with `- ` to make a bullet.
- The one component change from the original template: `src/components/section/work-section.tsx` renders
  descriptions as Markdown so bullets display.
- Template: Starfolio (MIT License), https://github.com/webrating/starfolio
