# Flourish Hajj & Umrah Services — Production Website

Premium bilingual (Bangla default + English) website for
Flourish Hajj & Umrah Services / Flourish Tours & Travels, Mohammadpur, Dhaka.

## Stack
React 18 (JSX) · Vite 5 · GSAP ScrollTrigger + SplitText (split headlines,
scroll reveals, parallax, sacred-route scrub) · Motion 11 (`motion/react` —
page transitions, nav indicator, menu, micro-interactions) · Lenis smooth scroll.
No Tailwind/TypeScript rewrite — existing stack kept deliberately.

## Run
```bash
npm install
npm run dev      # local development
npm run build    # production build -> dist/
npm run preview  # preview the production build
```
Deploy `dist/` to Vercel (vercel.json SPA rewrites included) or any static host.

## Structure
- `src/data/content.js` — editable agency content: contact, services,
  packages (price/date/hotel = null until confirmed), visa destinations, nav.
- `src/data/i18n.js` — all Bangla + English strings, WhatsApp templates,
  page titles/descriptions.
- `src/components/` — Header (language switcher), Footer, Cards, Loader, RouteMap.
- `src/pages/` — Home + Hajj/Flights/Visa/Tours/About/Contact.
- `public/` — fonts (PP Neue Montreal, Milky Walky, Hind Siliguri OFL),
  images, robots.txt, sitemap.xml.

## Before launch
1. Read `MISSING-INFO.md` — agency approvals and unconfirmed content.
2. Replace `SITE_URL` in `src/data/content.js` and the `flourish.example.com`
   URLs in `index.html`, `public/robots.txt`, `public/sitemap.xml`
   with the confirmed new domain. Never link the old advertised domain —
   it currently opens an unrelated gambling page.
3. Add confirmed package prices/dates/hotels in `src/data/content.js`.
4. Replace stock photography with approved agency photos when supplied.

## Booking
No backend by design: every CTA opens WhatsApp `wa.me/8801329726873`
with a per-service prefilled message (Bangla or English to match the UI),
forms submit through WhatsApp, phone numbers are `tel:` links.
