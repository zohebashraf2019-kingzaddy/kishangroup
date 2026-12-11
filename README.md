# The Kishan Group — Corporate Website

Luxury corporate website for **The Kishan Group**, a family-owned hotel management and development company headquartered in Reno, Nevada.
Designed & developed by [Nexora Digital LLC](https://www.nexoradigital.live/).

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion · d3-geo · Zod · pdf-lib · Resend · Vercel

## Run locally

```bash
npm install
cp .env.example .env.local   # optional — forms run in demo mode without it
npm run dev                  # http://localhost:3000
```

## Deploy (Vercel)

1. Import this repo in Vercel (framework preset: Next.js).
2. Add the environment variables from `.env.example`:
   - `RESEND_API_KEY`, `MAIL_FROM` (on a domain verified in Resend)
   - `CAREERS_EMAIL`: inbox that receives job applications
   - `INQUIRY_EMAIL`: inbox that receives partnership and contact inquiries
3. Deploy.

## Online job application

`/careers/apply` is a 5-step form that mirrors the company's paper *Employment / Job Application* section by section
(personal, eligibility, education, 3 employers, 3 references, military, background consent, certification and typed signature).

On submit, `/api/apply`:
1. Validates everything server-side (Zod), checks a honeypot and minimum fill time, and rate-limits by IP.
2. Validates the optional résumé by extension **and** file signature (PDF/DOC/DOCX, ≤ 4 MB).
3. Generates a branded **PDF of the completed application**.
4. Emails it to `CAREERS_EMAIL` **with the PDF and résumé attached** (reply-to = applicant), then sends the applicant a confirmation.

> **SSN is deliberately not collected online.** Emailing Social Security Numbers is a data-security liability; collect it during onboarding.

Without email env vars the form runs in **demo mode** and offers the generated PDF for download, so the client can preview the flow.

## Where to edit content

| What | File |
| --- | --- |
| Company address, phone, nav, brands, dev credit | `src/lib/site.ts` |
| Properties (add/remove, `published` flag, booking links, photos) | `src/data/properties.ts` |
| Values, capabilities, timeline | `src/data/content.ts` |
| Leadership profiles (empty until approved) | `src/data/leadership.ts` |
| Job postings (empty → general application shown) | `src/data/jobs.ts` |
| Photography registry (authentic vs demo) | `src/lib/media.ts` |
| Hero film | `public/video/kishan-film.mp4` + poster |
| Property photos (`image` + optional `gallery` per property) | `public/images/properties/` + `src/data/properties.ts` |

Map outlines are pre-generated: `node scripts/build-map.mjs`.

## Content verification notes (for client review)

- Property list = official Property Directory (Dec 2026). "Four Points at Sheraton Juneau" corrected to *Four Points by Sheraton Juneau*.
- **Hotel Bayfront** still says "Coming Soon 2025" on the live site. Confirm the timeline.
- **Best Western Helena/Capitol Hotel**: name updated to match the official Best Western listing (the Kishan directory says "Best Western Helena").
- **Hotel Arya (Miami)** and the other historical properties in the brief are **not** on the current directory. Hotel Arya is kept with `published: false`.
- HQ address uses the live site (5851 S. Virginia St., Reno, NV 89502), not the 1975 Selmi Drive address in the brief.
- Statistics come only from published facts (property count, states, brand relationships, three founding grandsons). There are no invented revenue, room or year figures.
- Corporate values are **proposed messaging** drawn from About-page language.
- Brand relationships are shown as typographic wordmarks. Swap in official logo files once brand-usage approval is in hand.
- **Property photos** (`public/images/properties/`) are photos of each hotel, supplied by Nexora or taken from the hotel's official brand page (Marriott / Best Western). Confirm the client is cleared to use brand-site photography, or swap in the company's own shots. Interior and lifestyle shots elsewhere are still Unsplash demo images.
- Demo imagery from Unsplash is flagged `authentic: false` in `src/lib/media.ts`. The hero film is a brand mood film, not footage of company properties. Replace both with licensed property photography and footage when available.
- `/admin` is a **clearly labelled preview** with no backend. Production plan: Supabase Auth + RLS + role-based access.
