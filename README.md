# Tanja's bageri

Mobile-first promo and ordering page (React + TypeScript + Vite). Customers pick items from the menu and send the order to Tanja as a pre-filled SMS. There is no backend.

## Run locally

```bash
npm install
npm run dev      # opens on http://localhost:5173 (also reachable from your phone on the same Wi-Fi)
npm run build    # production build into dist/
```

## Where to edit things

| What | File |
| --- | --- |
| Phone number, Facebook, Instagram | `src/data/site.ts` |
| Menu items and prices | `src/data/menu.ts` |
| Pictures and videos | Put files in `public/gallery/`, then list them in `src/data/gallery.ts` |
| Logo | `public/logo.png` |
| Christmas cookie box (price, pictures) | `src/data/christmas.ts`, pictures in `public/christmas/` |
| Turn the Christmas look on/off | `christmas: true/false` in `src/data/site.ts` |
| Colors and layout | `src/index.css` |

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. On vercel.com choose **Add New → Project** and import the repo. Vercel detects Vite on its own (build: `npm run build`, output: `dist`).
3. Make the QR code from the URL Vercel gives you (or your own domain once it is added).
