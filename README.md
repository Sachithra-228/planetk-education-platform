# planetk-education-platform

> Bilingual (English / සිංහල) study-in-Korea consultancy platform for **Planet K Education**: public website, staff CRM & case console, and student portal. This repository currently holds the **UI/UX design baseline** (interactive prototype) delivered on 26 Dec 2026.

**Owner:** Planet K Education · **Built by:** SYNCODE · **Status:** design baseline v1.0 (prototype, synthetic data)

## Repository details (copy into GitHub)

| Field | Value |
|---|---|
| **Name** | `planetk-education-platform` |
| **Description** (≤350 chars) | Bilingual (EN/සිං) study-in-Korea consultancy platform for Planet K Education: public website, lead CRM, student case workflow, document review, finance and student portal. UI/UX design baseline: interactive prototype and design system. |
| **Topics** | `education` `consultancy` `crm` `student-portal` `design-system` `nextjs` `postgresql` `sinhala` `i18n` `sri-lanka` `south-korea` |
| **Visibility** | Private (source and data belong to Planet K) |

## What is in this prototype

| Page | File | What it shows |
|---|---|---|
| Public website | `index.html` | Home, About, Services, Study in Korea (search/filter), Courses & Scholarships, Success Stories, Leadership, Locations, Contact. Brand loader, page-transition wipe, hero slideshow, scroll reveals, word-by-word statement, pinned horizontal journey, parallax photos, full-screen menu. Strict EN / සිං switch (each mode shows one language only), enquiry form with validation and UTM capture. |
| Staff console | `admin.html` | Dashboard with KPIs (denominators shown), lead Kanban (drag & drop, duplicate check, lost/deferred reasons, registration gate), 11-stage case workflow with exit gates, document review, finance ledger (receipts, reversals, refund approval), university catalogue verification, role matrix and audit log. Switch role (top right) to see access rules. |
| Student portal | `portal.html` | Mobile-first: timeline, next action, document checklist with upload and correction reasons, fees & receipts, messages, parent access toggle. EN / සිං. |
| Design system | `design-system.html` | Colour, type, buttons, badges, forms, cards, stepper, overlays, principles, breakpoints. |
| Launch timeline | `timeline.html` | Interactive Gantt of the 14 Dec 2026 – 01 Jan 2027 plan with progress tracking. |

## Run locally

No build step. Any static server works:

```powershell
python -m http.server 5190
```

Open <http://localhost:5190/>. Use the floating **Prototype** menu to move between pages.

## Site editor (landing-page content)

Staff can change landing-page text (English and Sinhala), photos and contact details at **`/editor.html`** without touching code.

- What can be edited: hero (label, headline, text, note, 4 photos and captions), introduction and facts, services heading, "Why South Korea" (text and 3 photos), FAQ, call-to-action (text and photo), WhatsApp / phone / email, footer text.
- English and Sinhala are edited separately. Changing only English leaves the Sinhala page on its old text.
- **Preview** opens the site with unpublished changes; **Publish** puts them live (1–2 minutes because of caching).
- If the API is not available, the site shows the original content, so nothing breaks.

**One-time setup on Vercel** (Project → Settings / Storage):
1. Storage → create a **Blob** store and connect it to this project with **Public** access, and tick **"Add a read-write token env var"** (this adds `BLOB_READ_WRITE_TOKEN`).
2. Environment variables: `ADMIN_PASSWORD` (the editor password) and `SESSION_SECRET` (any long random string).
3. Redeploy.
4. Check: sign in at `/editor.html`, change the hero label, Publish, reload the site after ~2 minutes, then restore the default.

Files: `api/` (Vercel functions: `login`, `content`, `upload`), `editor.html` + `assets/js/editor.js`, `assets/js/site-content.js` (what is editable, and applies saved content on the site).

**Local:** put `ADMIN_PASSWORD=...` in `.env.local` (git-ignored), run `npm install` then `npm run dev`, open http://localhost:5191/editor.html. Without a Blob token, content and photos are saved in `.data/` (git-ignored).

## Important notes

- **All data is synthetic.** University entries are *sample, unverified* listings; testimonials, director profile and addresses are placeholders. Replace with approved content before launch.
- **Sinhala copy is a working draft** and needs review by a native speaker.
- Photos are Unsplash images loaded from images.unsplash.com for the prototype. Replace them with Planet K's own or properly licensed downloaded photos before launch.
- The prototype does not send enquiries, store files or take payments. Nothing guarantees admission, scholarships or visa approval.
- Planned production stack (to be confirmed): Next.js + TypeScript + Tailwind, PostgreSQL + Prisma, Auth.js with MFA, private S3-compatible storage, background job queue.

## Structure

```
index.html  admin.html  portal.html  design-system.html  timeline.html
assets/
  logo-emblem*.png  Planet K Group emblem (from the client logo): header, favicon, loader
  logo-full.png     full client logo (emblem + wordmark)
  css/  base.css (tokens + components) · web.css (public site) · site.css · app.css
  js/   core.js (icons, modal, toast, i18n, charts) · data.js (synthetic data)
        site.js + site-i18n.js · admin.js · portal.js
```
