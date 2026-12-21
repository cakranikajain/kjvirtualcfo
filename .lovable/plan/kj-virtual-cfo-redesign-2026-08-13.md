# KJ Virtual CFO — Redesign

A full visual and structural rebuild of officalkjvirtualcfo.netlify.app as a multi-page site, keeping all existing content and offers intact.

## Visual direction

- **Palette — Emerald Prestige:** deep emerald `#064e3b` as the base, `#0d7a5f` for surfaces and accents, gold `#c9a84c` for CTAs, pricing and highlights, warm cream `#f5f0e0` for light sections. Reads as luxury finance authority rather than generic consulting blue.
- **Typography — Architectural:** Urbanist for headings (tight tracking, heavy weights), Epilogue for body. Loaded via the root head, wired into theme tokens.
- **Layout — Full-width sections:** stacked full-bleed bands with alternating emerald/cream backgrounds, generous vertical rhythm, one idea per band. Restrained motion — reveal-on-scroll for section headings only.

## Pages

| Route | Content |
|---|---|
| `/` | Hero (headline, dual CTA, founder portrait), Why Choose Us (4 points), Working Capital Mastery band, Core Expertise preview (6 services), Automation Journey (4 phases), Workshops preview, Success Stories, Contact CTA |
| `/services` | All 6 services in depth: Working Capital, Business Automation, Virtual CFO, Internal Audit, MIS Reporting, Financial Planning |
| `/workshops` | ShiftX ₹1,999 · 1 Day ₹3,999 · 4 Day ₹14,998 (Most Popular) · 9 Week ₹1,49,999, plus the KJ Online Cash Flow Mastery block |
| `/about` | CA Kranika Jain bio, 7+ years, 500+ businesses, qualifications, How We Work (4 steps) |
| `/contact` | Consultation form: name, phone, email, business type, message |

## Key design moves

- Hero: emerald field with a gold hairline grid, headline left, founder portrait right in a soft-edged frame with floating capability chips (Business Automation / Virtual CFO / Working Capital).
- Services rendered as bordered cards on cream with a gold rule on hover — no drop-shadow soup.
- Automation Journey as a horizontal 4-phase rail with a connecting gold line; stacks vertically on mobile.
- Workshop pricing cards: emerald cards, gold price type, one card elevated as "Most Popular" with a gold border.
- Numbered process steps in oversized outlined numerals rather than icon circles.
- Sticky slim header: wordmark, 4 nav links, one gold "Book Consultation" button. Minimal footer.

## Technical notes

- Tailwind v4 tokens in `src/styles.css` (`@theme inline` + `:root`), all colors as oklch. No hardcoded color utilities in components.
- Urbanist + Epilogue loaded with `<link>` tags in `src/routes/__root.tsx` head; families registered as `--font-display` / `--font-sans`.
- One route file per page under `src/routes/`, each with its own `head()` title/description/og tags. Root placeholder at `src/routes/index.tsx` is replaced.
- Shared `Header`/`Footer` rendered in `__root.tsx` around `<Outlet />`.
- Hero portrait and section imagery generated as assets under `src/assets/`.
- Contact form is presentational (client-side validation + success state). Wiring submissions to a backend/email would be a follow-up step — say the word and I'll include Lovable Cloud for storing leads.
