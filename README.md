# ADVERIXA MEDIA — Website + Admin Panel

Zero-dependency Node.js site (needs **Node 18+**, no `npm install`).

## Run (VS Code)
1. Unzip, open the folder in VS Code.
2. Edit `.env` → set a strong `ADMIN_PASSWORD`.
3. Terminal: `node server.js`  (or `npm start`)
4. Site: http://localhost:3000   Admin: http://localhost:3000/admin

## What you can edit in /admin (no code)
Phone, WhatsApp, email, address, social links, logo/favicon, hero text, SEO text, all services, industries, case studies, testimonials, blog posts, FAQs, about/privacy/terms, tracking IDs (GA4, Meta Pixel, Google Ads), CRM webhook. Upload images directly. View/download leads (CSV).

## Data
- `data/content.json` — all site content (backup `.bak` made on each save)
- `data/leads.json` — form submissions
- `public/uploads/` — uploaded images
Back these up regularly.

## Go live
Deploy to any Node host (Render, Railway, VPS, cPanel Node app). Set env `ADMIN_PASSWORD`, `PORT`; put HTTPS in front (host or Nginx/Cloudflare). Set "Website URL" in admin (used for canonical, sitemap, social tags). Submit `/sitemap.xml` in Google Search Console. Use a host with a persistent disk (data and uploads are files).

## Before launch checklist
Replace `[ADD BUSINESS EMAIL]`/`[ADD BUSINESS ADDRESS]`, add real case studies/testimonials (only verified/approved), get privacy & terms reviewed by a lawyer.
