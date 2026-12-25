# The Dry Texter & The Rude Girl — Dual Portfolio

A playful, responsive, animated dual portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## Quick Customization

All character names (`"Mr. K"` and `"Ms. Attitude"`), copy, stats, skills, achievements, Chat Lab scripts, timeline milestones, and contact modal messages live in one file:

- `src/data/portfolioConfig.js`

Edit `CHARACTER_NAMES` at the top of `src/data/portfolioConfig.js` to rename either character across the entire site automatically.

## Running Locally

```bash
cd dry-texter-rude-girl
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

### Option A: Vercel Dashboard (GitHub / GitLab / Bitbucket)
1. Push the `dry-texter-rude-girl` folder (or make it the root of its own repository).
2. In Vercel, click **Add New → Project** and import the repository.
3. If the project lives inside a subfolder, set **Root Directory** to `dry-texter-rude-girl`.
4. Confirm Framework Preset is **Vite**, Build Command is `npm run build`, and Output Directory is `dist` (`vercel.json` is already included).
5. Click **Deploy**.

### Option B: Vercel CLI
```bash
npm i -g vercel
cd dry-texter-rude-girl
vercel --prod
```
