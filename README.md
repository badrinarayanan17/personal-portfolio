# Badrinarayanan Srinivasan · Portfolio

Personal site built with **Next.js 16 (App Router) + TypeScript + Tailwind CSS 4**, ready for Vercel.

## ✏️ Updating the site

Almost everything lives in **one file: [`src/content/profile.ts`](src/content/profile.ts)**.

| Want to… | Edit in `profile.ts` |
| --- | --- |
| Change the hero headline / typed lines | `headline`, `terminalLines` |
| Update "Who I am" / "What I'm doing now" | `whoIAm`, `whatImDoing.items` |
| Add a new workshop | add an entry to `workshops.past` (newest first) |
| Add student feedback | add `{ quote, name, role }` to `testimonials` |
| Update education | `education` |
| Change contact email / socials | `contact.email`, `socials` |

Leave any text as `""` to hide it. Put photos in `public/images/` and reference them as `"/images/your-photo.jpg"`.

Commit and push to GitHub, and the site redeploys automatically in a minute or two.

## Run locally

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
```

## Deploy on Vercel instead (optional)

1. Push this repo to GitHub.
2. Go to <https://vercel.com/new>, import the repo, keep the defaults, click **Deploy**.
3. Copy your live URL into `seo.siteUrl` in `profile.ts` (used for link previews).
   On Vercel no base path is needed, so the GitHub Pages workflow can stay or be deleted.
4. Optional: add a custom domain in Vercel → Project → Settings → Domains.

## Brand

- Colours: ink `#111111`, sun yellow `#f5b700`, paper `#fbfaf7`
- Fonts: Gloock (headlines), Figtree (text), JetBrains Mono (terminal line), Caveat (hand note)
- Assets in `public/images/` come from the LinkedIn/YouTube banner set.

## Hosting on GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds a static version of the site and publishes it to GitHub Pages on every push to `main` (Settings → Pages → Source must be **GitHub Actions**). Live at `https://<username>.github.io/<repo>/`.
