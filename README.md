# FUNORA – Play More. Think Faster. Have Fun.

FUNORA is a lightweight, mobile-first static web entertainment platform featuring **15 fully playable browser mini-games**, a rotating **Daily Challenge**, **local device score tracking**, **Light/Dark mode**, and **instant social sharing**.

## Features

- **15 Playable Browser Games**: Tic Tac Toe, Rock Paper Scissors, Memory Match, 2048, Snake, Minesweeper, Word Guess, Hangman, Simon Says, Reaction Time Test, Typing Speed Test, Math Sprint, Number Guessing, Color Match, and Connect Four.
- **Zero Backend Required**: Runs 100% client-side using React, TypeScript, Vite, Tailwind CSS, and `localStorage`.
- **Responsive Light & Dark Themes**: Persists theme preference across visits.
- **SEO & Social Sharing**: Route-specific page titles, meta descriptions, canonical URLs, JSON-LD structured data, OpenGraph tags, Web Share API, Copy Link, WhatsApp, Facebook, and X sharing.
- **Configurable Ad Slots**: Toggle ad placeholders globally or per placement inside `src/config/ads.ts`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

This generates the static production bundle inside the `dist/` directory.

## Deploying to Cloudflare Pages

FUNORA is pre-configured for static hosting on **Cloudflare Pages**, including SPA fallback routing via `public/_redirects` (`/* /index.html 200`) so direct links and refreshes on routes like `/games/snake` or `/games/2048` work without 404 errors.

### Option 1: Git Integration
1. Push this repository to GitHub or GitLab.
2. In the Cloudflare Dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Use these build settings:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Click **Save and Deploy**.

### Option 2: Direct Upload (ZIP / Wrangler)
1. Run `npm install && npm run build` locally.
2. Upload the generated `dist/` folder in **Cloudflare Pages → Direct Upload**, or deploy with Wrangler:
   ```bash
   npx wrangler pages deploy dist --project-name=funora
   ```

## Configuration Notes

- **Site URL**: Update `src/config/site.ts`, `public/robots.txt`, and `public/sitemap.xml` with your production domain if deploying to a custom domain.
- **Advertisements**: Edit `src/config/ads.ts` to enable, disable, or swap ad network scripts into `src/components/AdSlot.tsx`.
