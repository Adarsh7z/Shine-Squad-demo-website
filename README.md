# Shine Squad: demo website

A premium website for **Shine Squad** (a unit of Car Jewel), a car protection, detailing and accessories showroom on Minister Road, Secunderabad, next to KIMS Hospital.

| Folder / file | What it is |
|---|---|
| [`web/`](web/) | The website: Next.js 15 + TypeScript. Setup, environment keys and deployment: [`web/README.md`](web/README.md) |
| [`assets/`](assets/) | Source photos (owner's store photos) and Car Jewel YouTube build thumbnails |
| [`SHINE-SQUAD-WEBSITE-PROMPT.md`](SHINE-SQUAD-WEBSITE-PROMPT.md) | The full design and build brief |
| [`LAUNCH-CHECKLIST.md`](LAUNCH-CHECKLIST.md) | Items the owner needs to confirm before going live |

## Quick start

```bash
cd web
npm install
npm run dev   # http://localhost:3100
```

## Highlights

- **"Consult on WhatsApp"** booking bar: name + Indian mobile number open WhatsApp with a ready-written enquiry. No backend needed; the site is fully static for Cloudflare Pages
- **Clickable Google reviews**: every card opens that exact review on Google Maps; fetched live from Google at build time when keys are set, with real saved reviews as a fallback
- Google Maps embed of the shop
- Full-bleed film hero with the name set large, a promise whose words light up as you read, and four pinned visit steps
- Recent builds from the Car Jewel YouTube channel
- 12 SEO service pages, LocalBusiness/FAQ/Service structured data, sitemap and robots
- Lighthouse (production build): desktop 99/100/100/100, mobile 87/100/100/100 (90 with real throttling)
