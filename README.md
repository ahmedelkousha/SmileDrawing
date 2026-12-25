# Smile Drawing — مركز رسمة الابتسامة

Bilingual (Arabic-first, RTL) public website for **Smile Drawing Dental & Cosmetic Center** in Jeddah, built with Next.js 16 (App Router), React 19, Tailwind CSS v4 and next-intl. Every page is available at `/ar` (default, RTL) and `/en` (LTR), with the language switcher keeping the visitor on the same page.

- **WhatsApp-first booking** — every CTA goes to WhatsApp with a prefilled message (booking, service question, doctor question, contact, review invite). No patient data is stored by the site.
- **Firestore-driven content** — services, doctors, gallery, testimonials, posts, FAQs and site settings are read server-side from Cloud Firestore, with an automatic bilingual seed fallback if Firebase is missing, slow or contains corrupted documents.
- **Editorial design** — brand gradients from dark teal to light teal (logo identity), bronze CTAs, champagne highlights on dark surfaces, serif display headings (`El Messiri` / `Alexandria` for Arabic, `Instrument Serif` / `Inter` for English), white rounded cards, pastel step cards, GSAP scroll reveals, SwiperJS carousels and a draggable before/after slider.

---

## 1. Quick start

```bash
# 1. Install dependencies
npm install

# 2. Create your local env file and fill in the values (see section 2)
cp .env.example .env.local        # Windows PowerShell: Copy-Item .env.example .env.local

# 3. (Optional, first run) replace the Cloud Firestore content with the bundled seed
npm run seed

# 4. Develop
npm run dev            # http://localhost:3000 → redirects to /ar

# 5. Production
npm run build
npm run start
```

> The site runs even without Firebase credentials: every getter falls back to `src/lib/seed`, so UI work never blocks on backend setup.

Other scripts: `npm run lint`, `npm run seed`.

---

## 2. Environment variables

Copy `.env.example` to `.env.local`. Every variable is optional — leave a value empty to use the built-in fallback.

| Variable | Scope | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | public | Canonical origin without trailing slash, e.g. `https://smiledrawing.sa`. Used by metadata, sitemap, robots, JSON-LD and share links. Falls back to `http://localhost:3000` when unset. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | public | International digits only (`966568032681`). Fallback used when settings are unavailable; the live value comes from `settings/site.whatsappNumber`. |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | public | Firebase web app config (6 keys). |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | public | ” |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | public | ” |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | public | ” |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | public | ” |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | public | ” |
| `FIREBASE_ADMIN_PROJECT_ID` | server (seed only) | Service account JSON → `project_id`. |
| `FIREBASE_ADMIN_CLIENT_EMAIL` | server (seed only) | `client_email`. |
| `FIREBASE_ADMIN_PRIVATE_KEY` | server (seed only) | `private_key`, quoted with literal `\n` line breaks. |

Firebase client config: **Firebase console → Project settings → General → Your apps → Web app**. Admin config: **Project settings → Service accounts → Generate new private key**.

### Firestore security rules

`firestore.rules` allows public reads of active content only (`active == true`, `approved == true`, `published == true`, any `settings/*`) and restricts all writes to admins. The site reads with the Firebase **client** SDK on the server, so it is bound by these rules. Deploy the rules if you haven't:

```bash
firebase deploy --only firestore:rules
```

---

## 3. Seeding Cloud Firestore

```bash
npm run seed        # = npx tsx scripts/seed.ts
```

The script loads `.env.local` (no extra dependency), signs in with the Admin SDK and:

1. **Replaces** `settings/site` with `seedSettings`.
2. **Deletes every existing document** in `services`, `doctors`, `gallery`, `testimonials`, `posts` and `faqs`, then writes the seed documents using deterministic IDs (slugs, `case-1…6`, `t-1…8`, `faq-1…15`). This guarantees stale/corrupted old documents can never mix with fresh content.

> ⚠️ It is a full replace for those six collections and `settings/site`. Don't keep manual edits in those collections unless you re-apply them.

Seed sources live in `src/lib/seed/` (`settings.ts`, `services.ts`, `doctors.ts`, `people.ts`, `faqs.ts`, `posts.ts`).

### Firestore schema

All user-facing text is bilingual: `{ ar: string, en: string }` (lists: `{ ar: string[], en: string[] }`). Both languages must be non-empty, otherwise the document is treated as invalid.

#### `settings/site`

```jsonc
{
  "clinicName": { "ar": "مركز رسمة الابتسامة لطب وتجميل الأسنان", "en": "Smile Drawing Dental & Cosmetic Center" },
  "tagline": { "ar": "…", "en": "…" },
  "logoUrl": "/images/brand/logo-transparent.png",
  "logoWhiteUrl": "/images/brand/logo-white.png",
  "phones": ["0568032681", "0541789378"],
  "whatsappNumber": "966568032681",          // digits only, international
  "email": "smiledrawing9@gmail.com",
  "address": { "ar": "…", "en": "…" },
  "workingHours": { "ar": "…", "en": "…" },
  "workingHoursNote": { "ar": "…", "en": "…" },
  "mapLink": "https://maps.app.goo.gl/…",     // "Get directions" button
  "mapEmbedUrl": "https://www.google.com/maps?q=…&output=embed", // <iframe src>
  "socials": { "instagram": "https://…", "snapchat": "https://…", "tiktok": "https://…", "x": "https://…" }, // youtube/facebook optional
  "stats": [{ "value": 6, "suffix": "+", "label": { "ar": "…", "en": "…" } }],
  "hero": {
    "eyebrow": { "ar": "…", "en": "…" },
    "titleLine1": { "ar": "…", "en": "…" },
    "titleLine2": { "ar": "…", "en": "…" },
    "subtitle": { "ar": "…", "en": "…" }
  },
  "about": {
    "story": { "ar": "…", "en": "…" },
    "vision": { "ar": "…", "en": "…" },
    "mission": { "ar": "…", "en": "…" },
    "values": [{ "title": { "ar": "…", "en": "…" }, "description": { "ar": "…", "en": "…" } }]
  },
  "seoDefaults": { "title": { "ar": "…", "en": "…" }, "description": { "ar": "…", "en": "…" } }
}
```

Missing optional fields fall back per-field to `seedSettings`; `socials` entries are only accepted as `https://` URLs. The literal `about.values` array at the document root is accepted as a legacy alias.

#### Collections

| Collection | Doc ID | Fields |
| --- | --- | --- |
| `services` | slug | `slug`, `category` (`prevention`, `restorative`, `prosthetics`, `implants`, `orthodontics`, `cosmetic`, `pediatric`), `title`, `shortDescription`, `fullDescription`, `benefits` (`LocalizedList`), `processSteps` (`[{ title, description }]`, both localized), `imageUrl`, `featured` (bool), `active` (bool), `order` (number) |
| `doctors` | slug | `slug`, `name`, `specialty`, `bio`, `education`, `photoUrl`, `yearsExperience` (number), `active`, `order` |
| `gallery` | `case-…` | `beforeImageUrl`, `afterImageUrl`, `serviceSlug` (must match an existing service), `caption`, `placeholder` (bool, shows the illustrative-samples note), `active`, `order` |
| `testimonials` | `t-…` | `name`, `service`, `text`, `rating` (1–5), `approved` (bool), `order` |
| `posts` | slug | `slug`, `title`, `excerpt`, `content` (localized; light markdown: paragraphs, `## ` headings, `- ` bullets), `coverImageUrl`, `category`, `published` (bool), `publishedAt` (`YYYY-MM-DD`), `readingTimeMinutes`, optional `seo: { title, description }` |
| `faqs` | `faq-…` | `question`, `answer`, `category` (`appointments`, `treatments`, `payment`, `aftercare`), `serviceSlugs?` (string[] — also lists the FAQ on those service pages), `active`, `order` |

**Fallback rule (`src/lib/data/index.ts`)**: each read has a 2.5 s timeout. If Firebase is not configured, unreachable, or a collection contains any invalid document (missing bilingual field, unknown category, unparseable date…), the whole collection falls back to the matching seed array so pages never render half-broken. Valid docs are filtered (`active`, `approved`, `published`) and ordered by `order` (posts: newest first). All getters are wrapped in React `cache()` and reused per request.

---

## 4. Booking & contact flow

- `src/lib/whatsapp.ts` is the **single** place that builds `wa.me` links and message templates: `normalizeWhatsAppNumber`, `buildGeneralInquiryMessage`, `buildServiceInquiryMessage`, `buildConsultationInquiryMessage` (services category cards), `buildDoctorInquiryMessage`, `buildBookingMessage`, `buildContactMessage`, `buildReviewInviteMessage`, `buildWhatsAppLink`, `buildWhatsAppShareLink`.
- `src/lib/links.ts` wraps these for server components (`generalWhatsAppUrl`, `serviceWhatsAppUrl`, `doctorWhatsAppUrl`, `reviewInviteWhatsAppUrl`).
- `/book` and `/contact` forms validate on the client with Zod (`src/schemas/forms.ts`), then show the "Taking you to WhatsApp…" overlay (`forms/redirect-overlay.tsx`), open the prefilled `wa.me` URL in a new tab after ~2 s, keep a manual link and a **Back to form** button. Nothing is stored — no database writes at all.
- `/book?service=<slug>&doctor=<slug>` preselects the form dropdowns (service pages, doctor pages and doctor cards link there).

---

## 5. Project structure

```
src/
  app/
    [locale]/
      layout.tsx            root html/body, fonts, localized metadata, NextIntlClientProvider
      error.tsx, not-found.tsx   standalone gradient status screens
      [...rest]/page.tsx    catches unknown localized paths so they render the localized 404
      (site)/
        layout.tsx          fixed header, skip link, footer, floating actions, Dentist JSON-LD
        loading.tsx         dark hero skeleton
        page.tsx            home
        about/ services/ services/[slug]/ doctors/ doctors/[slug]/ gallery/
        book/ blog/ blog/[slug]/ testimonials/ faq/ contact/ privacy/ terms/
    robots.ts, sitemap.ts, globals.css, favicon.ico
  components/
    layout/                 site-header, header-top-bar, mobile-menu, locale-switcher, site-footer, floating-actions, status-screen
    home/                   hero, stats, services preview, why, journey, results, doctors, testimonials, faq, blog, cta
    cards/                  service-card, doctor-card, post-card, testimonial-card
    carousels/carousel.tsx  SwiperJS wrapper (RTL aware, custom prev/next, A11y + Keyboard, optional equal-height slides)
    carousels/doctors-carousel.tsx  Home doctors center-stage slider (flat 82% side shrink, auto-advance, dots, pause/play)
    gallery/                before-after-slider, gallery-explorer (filters + lightbox)
    services/ blog/         services-hero, services-grid, category-card, blog-explorer, post-body, share-buttons
    forms/                  booking-form, contact-form, redirect-overlay, form-field
    faq/                    faq-list (Base UI accordion)
    contact/                copy-phone-button
    legal/                  legal-page
    motion/                 gsap.ts (registers ScrollTrigger once), reveal.tsx (Reveal, Stagger), count-up.tsx
    sections/               cta-banner
    ui/                     button (cva variants), accordion, eyebrow, section-heading, hero-backdrop (PageHero), smart-image, states, star-rating, brush-stroke
  content/legal.ts          bilingual privacy policy + terms content
  i18n/                     routing.ts (ar default, en, always prefix), request.ts, navigation.ts
  lib/
    data/index.ts           Firestore reads + normalizers + seed fallback
    seed/                   bilingual seed content
    firebase/client.ts      lazy Firebase app + Firestore singleton
    env.ts, constants.ts, links.ts, whatsapp.ts, categories.ts, service-category-cards.ts, navigation.ts, format.ts, seo.ts, utils.ts
  messages/                 ar.json, en.json (identical key sets)
  schemas/forms.ts          Zod schemas + error-code helpers
  types/index.ts            shared content types
  proxy.ts                  next-intl middleware
scripts/seed.ts             Admin SDK seed (full replace)
public/images/              brand logos, doctor posters (.png), services, gallery pairs, hero-mobile.webp, hero-desktop2.png, family.webp, tooth-crown.png (plus unused source images — see checklist)
```

---

## 6. Internationalization

- `next-intl` with `locales: ["ar", "en"]`, `defaultLocale: "ar"`, `localePrefix: "always"`, `localeDetection: false`. `/` redirects to `/ar`.
- UI copy lives in `src/messages/ar.json` and `src/messages/en.json`. **Both files must keep identical keys** — add new strings to both.
- Routing helpers (`Link`, `usePathname`, `useRouter`, `redirect`) come from `@/i18n/navigation`; server helpers (`getTranslations`, `getLocale`, `setRequestLocale`) from `next-intl/server`.
- `<html lang dir>` is set per locale; directional utilities (`start/end`, `ms/me`, `ps/pe`, `rtl:` variants) are used throughout. The language switcher swaps the locale on the **same path**.

## 7. Design system

- All tokens are declared once in `src/app/globals.css` (`:root`, `@theme inline`): colors, gradients (`bg-hero`, `bg-cta`, `bg-footer`), shadows (`shadow-card/soft/float`), animations. **Components never hardcode hex values** — use the Tailwind tokens/utilities.
- Palette (from the logo identity): **Dark Teal `#092A35`**, **Deep Teal `#103B45`**, **Teal `#1D5059`**, **Medium Teal `#306671`**, **Light Teal `#397783`** and **Bronze `#8D6234`**. Dark sections, headings and the three gradients (`bg-hero`, `bg-cta`, `bg-footer`) run from dark teal to light teal using those shades; **bronze** (`accent` = CTA buttons, `accent-deep` = hover/pressed, white text) drives primary actions and light-surface accents; **champagne** (`accent-strong` `#EFD9AE`) highlights text, icons and eyebrow dots on dark teal surfaces; **teal** (`sky`, and `sky-strong` `#306671` for text/icons on light surfaces) drives secondary accents. Use `text-accent-strong` / `text-white` (not `text-accent`) on dark backgrounds; keep `text-accent` / `bg-accent` for light surfaces and buttons. The legacy token slots (`navy*`, `sky*`) are kept so components stay stable: `navy*` = dark teal, `sky*` = light teal. Pastel step tiles are soft teal, sand, pale gold and sage tints drawn from the same family.
- Shape language: mostly white `rounded-2xl/3xl` cards and pills; buttons and form controls use the smaller `rounded-md` shape with a subtle `active:scale-[0.98]` press.
- Header: fixed, transparent over dark heroes with the white logo, turning solid white with the color logo after 24 px of scroll (or when the mobile menu opens). A slim top strip with opening hours + social icons sits above the nav from `md` up and collapses when the header turns solid.
- Home hero: full-bleed photo (`hero-mobile.webp` on phones, `hero-desktop2.png` from `sm` up), mirrored in English so the family sits away from the headline, with a light dark-teal scrim on phones and a soft gradient from the headline side on larger screens. Headline copy comes from Firestore `settings/site.hero`.
- FAQ accordion (`ui/accordion.tsx`, Base UI): single-open by default (`openFirst`), open trigger gets a bronze icon; carousels use `rounded` nav buttons.
- Services cards: the numbered category cards (`category-card.tsx`, built by `getServiceCategoryCards` in `src/lib/service-category-cards.ts`) are shared by the services page grid and the home services carousel. Numbers, titles, descriptions and tag phrases live in `serviceCategoryCards` (`src/lib/categories.ts`) and `services.cards.*` in the message catalogs; tags deep-link to the matching service pages, "book consultation" opens prefilled WhatsApp, and the dark CTA tile closes the set (eighth grid cell / last carousel slide).
- "Why Smile Drawing?" (`home/why-section.tsx`): five feature cards with pastel icon tiles on a white band — listen first, treatment plan, specialties in one place, doctors with varied expertise, follow-up. The row wraps as a centered 3 + 2 layout on desktop (`lg`), 2 + 2 + 1 on tablet (`sm`), stacked on phones; cards in the same row share a height. Copy lives in `home.why.features.f1…f5`.
- Home doctors showcase (`home/doctors-preview.tsx` + `carousels/doctors-carousel.tsx`): eyebrow + serif headline "أياد ترسم ابتسامتك" on white, then a full-bleed dark-teal stage with a flat, centered Swiper row. The centered portrait is full size, every side portrait shrinks to 82% anchored bottom-center (driven per slide from Swiper's real-time `progress`, so the scale morphs during drags and 1 s slides), with a champagne brush flourish floating above the active portrait. Peeking cards at the stage edges fade via a CSS mask. Under the row, only the active doctor's name + specialty are shown (serif name, animated in on change, linking to the profile); controls are prev / 6 dots / next / pause-play. Autoplay advances every 4.2 s, loops both ways, pauses on hover and on keyboard focus inside the showcase, and is disabled (with the pause button hidden) under `prefers-reduced-motion`. Arrow keys, Home and End steer the slider only while focus is inside it. Below the stage: "تعرف على أطبائنا" + short subtitle + a bronze-brush-underlined link to `/doctors` with an arrow badge.
- Doctor cards (`cards/doctor-card.tsx`, used on `/doctors` and related doctors): white `rounded-3xl` card, pale-teal `9:10` portrait panel with the cut-out portrait at 90% and a floating years-of-experience pill, then specialty (teal), serif name, an education block (graduation icon tile + label + degree), and a "View profile" footer. The whole card is one stretched link to `/doctors/[slug]`; no WhatsApp shortcut on the card (booking lives on the profile page and CTA banner).
- Fonts via `next/font`: `El_Messiri` + `Alexandria` (Arabic) and `Instrument_Serif` + `Inter` (English). `html[lang]` maps `--font-display` / `--font-body`. `.font-heading` sets its own weights — never combine it with Tailwind `font-*` weight utilities (the English serif ships in one weight).
- Icons: `react-icons/ri` (Remix) and `react-icons/fa6` (Font Awesome 6).
- `cva`-based `buttonVariants` (`accent | navy | whatsapp | outline | outline-light | white | ghost`, sizes `sm | md | lg | icon`) is applied to links via `cn(buttonVariants(...))`.
- No prices are shown on cards; content explains options and asks visitors to contact the clinic.

## 8. SEO

- Per-page `generateMetadata` using `buildPageMetadata` (`src/lib/seo.ts`): localized title/description, canonical, `hreflang` alternates (`ar`, `en`, `x-default → ar`), Open Graph + Twitter cards.
- `Dentist` JSON-LD on every site page (`getDentistJsonLd`): name, phones, address, opening hours (Sat–Thu 13:00–22:00), map, socials.
- `src/app/sitemap.ts` lists static pages + all services, doctors and posts with `hreflang` alternates; `src/app/robots.ts` points to the localized sitemap.
- HTML `lang`/`dir`, semantic landmarks (`header`, `nav`, `main`, `footer`, `article`), skip link, focus rings, `aria-current`, labeled controls, keyboard-operable accordions/carousels/comparison slider/lightbox/dialog.

---

## 9. Extra libraries beyond the base starter

| Library | Why |
| --- | --- |
| `next-intl` | Locale routing (`ar`/`en`), request proxy (`src/proxy.ts`), server/client translations. |
| `gsap`, `@gsap/react` | Scroll-triggered reveal animations; registered once in `motion/gsap.ts`, `gsap.matchMedia` respects `prefers-reduced-motion`. |
| `swiper` | Generic home carousels + the doctors center-stage showcase (RTL aware). Needs `swiper-no-swiping` on before/after sliders inside slides. |
| `@base-ui/react` | Accessible accordion primitives used by the FAQ (`ui/accordion.tsx`). |
| `zod` | Client-side validation of the booking/contact forms. |
| `date-fns` | Arabic/English date formatting (`ar-SA`, `en-US`). |
| `react-icons` | Remix + Font Awesome 6 icon sets. |
| `class-variance-authority`, `clsx`, `tailwind-merge` | Variant-based button styles and class merging. |
| `firebase` | Client SDK used for server-side Firestore reads. |
| `firebase-admin` (dev) | Used only by `scripts/seed.ts`. |
| `tsx` (dev) | Runs the TypeScript seed script. |

---

## 10. Final checklist

### Complete

- [x] Bilingual `/ar` (RTL) + `/en` (LTR) routes, language switcher on the same path, localized metadata + `hreflang`.
- [x] Fixed header (transparent white logo over dark heroes with hours + socials top strip from `md` up → solid white with color logo and collapsed strip on scroll/open), desktop nav from `xl`, full-screen mobile menu, Book Now.
- [x] Footer (teal gradient, large white logo, nav, top services, contact + hours, socials), floating WhatsApp button, scroll-to-top.
- [x] Home: full-bleed image hero (Firestore-driven headline/subtitle), animated stats, services carousel (same 01–07 numbered category cards + dark WhatsApp tile, equal-height slides), why-us (five cards: listen first, treatment plan, specialties in one place, doctors, follow-up), journey steps, featured before/after results, doctors center-stage showcase (looping autoplay carousel + "meet our doctors" block and link), testimonials carousel, FAQ preview (intro + top 5 accordion), latest posts carousel, CTA.
- [x] About (story, vision/mission, values, facilities, technology, certifications, CTA).
- [x] Services: dark split hero (large display title with the supporting paragraph beside it) + 4×2 card grid (RTL-mirrored, 2-up on tablet, stacked on phones): seven numbered category cards (01–07) with service tag links and a prefilled WhatsApp "book consultation" CTA, plus a dark teal WhatsApp CTA tile as the eighth card (the same cards power the home services carousel); service detail pages (overview, benefits, steps, FAQs, related cases, sticky booking card, related services, CTA).
- [x] Doctors listing (portrait with years pill, specialty, serif name, education block, profile link; whole card links to the profile) + profile (bio, education, specialty, years, booking card, more doctors).
- [x] Gallery (category filter, draggable before/after sliders, lightbox, placeholder note).
- [x] Booking page (how booking works, Zod-validated form, preselection via query params, "redirecting to WhatsApp" overlay with manual link + back, info sidebar).
- [x] Blog listing (search + pagination) and post page (light-markdown body, share buttons + copy link, related posts, CTA).
- [x] Testimonials (average rating summary + grid + review invite), FAQ (grouped by category + category nav), Contact (form, contact info with copy-phone, socials, Google Map, hours), Privacy, Terms.
- [x] Localized 404 and error boundary, loading skeleton, empty states.
- [x] Firestore data layer with timeout + seed fallback, bilingual seed + full-replace seed script, `.env.example`, `firestore.rules`.
- [x] `tsc --noEmit`, `npm run lint`, `npm run build` pass.

### Placeholder / sample content (replace via seed or Firestore)

- [ ] **Gallery before/after images** are illustrative samples (`placeholder: true`) — the "before" images are neon-green tinted versions so they are obviously not real clinical photos. Replace with consented real cases and set `placeholder: false`.
- [ ] **Testimonials** (`t-1…t-8`) are sample reviews written to demonstrate the layout. Replace with real approved reviews.
- [ ] **Doctor photos** are the clinic's brand-framed cut-out portraits (gold/teal ribbon) placed on a pale-teal `9:10` panel (`scale-90 object-top`) in the showcase and cards. Replace with clean high-resolution portraits if the clinic has them (or remove the scale/frame offset if using full-bleed photos).
- [ ] **Social links** (`settings.socials`) point to platform home pages (`instagram.com`, `snapchat.com`, `tiktok.com`, `x.com`) until the official accounts are supplied.
- [ ] **Map embed** uses a generic Google Maps query for Palestine Street, Jeddah; replace `mapEmbedUrl` with the clinic's exact embed.
- [ ] **Blog articles** are educational drafts — have the medical team review before publishing updates.
- [ ] **Legal pages** (privacy policy, terms) are solid drafts — have them reviewed by the clinic's legal counsel.
- [ ] **About page claims** (facilities, technology, licensing/accreditation bullets) are based on the clinic brief — confirm wording and official license/accreditation details.
- [ ] **Unused source assets** (not referenced anywhere on the site): `public/images/Warm Family Portrait on Teal Sofa.png` (1.7 MB), `public/images/smiley.png` (1.8 MB), `public/images/smiley1.png` (1.7 MB) and the six `public/images/doctors/dr-*.jpeg` source portraits (the site uses the `.png` posters) — delete them or reuse them.

### Needs input from the clinic

- [ ] Confirm the **official WhatsApp booking number** (`whatsappNumber`), phone numbers and email currently used on the site.
- [ ] **Working hours**: Ramadan and holiday schedules ("will be announced later" is shown).
- [ ] Doctor roster details: English spellings of names (e.g. **Dr. Saber Anqid**), Dr. Elham's title, **Dr. Raneem's years of experience** (placeholder `3`), any additional credentials.
- [ ] **Treatment timelines, aftercare instructions and payment/insurance policy** (card, Mada, Tabby, Tamara, cash; no insurance) — confirm before adding more detail to service pages/FAQs.
- [ ] Whether any specific **pricing or consultation fee** information should be published (cards currently show no prices by design).
- [ ] Real before/after photos, real testimonials, real doctor portraits, official social URLs and exact map embed (see above).
- [ ] Production domain for `NEXT_PUBLIC_SITE_URL` (social previews and canonical URLs depend on it).
