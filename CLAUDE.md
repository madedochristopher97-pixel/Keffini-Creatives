# Keffini Creative Studio – Vite + React + TS port of the Framer site

## Rules
- Components in `src/components/framer/` are Framer-generated. DO NOT edit them; wrap them or override via props/CSS.
- Reference screenshots: `docs/reference/`. Check every change in the browser (`npm run dev`) against them.
- Commit after each completed step.

## Fonts
- Headings/display: **Dr Boysk** (family names `'Dr Boysk DEMO VERSION'` and `'Dr Boysk DEMO VERSION Regular'`).
  Source: `~/Downloads/dr-boysk-font-1767845610-0/Dr-Boysk-DEMO-VERSION-BF695f1f3b93a77.otf`
  → copy to `public/fonts/`, declare `@font-face` in `src/styles/tokens.css`.
- Everything else (body, UI, nav, buttons, counters, FAQ): **Outfit** (NOT Inter Display). Load via Google Fonts or
  `@fontsource/outfit`. If any Framer component references Inter / "Inter Display", override with Outfit in CSS.

## Pages
Home, Projects, Contact, Thank You, Privacy.

## Known issues
- Hero/CardWorks images: props `bzGCxZlef, LFd6Pb2Zf, uD5pBfuSj, V6sx94wG_` never passed.
- Contact/Thank You/Privacy blank: Framer scroll-in effects start at opacity 0 (see `src/utils/effects/`).
- `Container.js` (Projects page; `Container2.js` is a copy) has an empty `__FRAMER_CMS_DATA__` stub.

## Layout (already imported from Framer "Design to AI" exports)
- `src/components/framer/` – all generated components + `_framer-runtime.js` (flat; components import `./_framer-runtime.js`).
  Hero.js = home, Container.js = Projects (CMS stub), Contact2.js, ThankYou.js, Legal.js = Privacy, Footer.js,
  Carousel3d*/Button* = 404 page parts. Default export per file; props use Framer IDs (see each `.d.ts`).
- `src/utils/` – LayoutIsland, ResponsiveWrapper, useStripFramerStyles.
- `src/utils/effects/<Page>Effects.tsx` – per-page FramerEffects (WAAPI replacement for scroll-in effects).
- `src/styles/tokens.css` – all 7 pages' tokens concatenated (dedupe if desired); `responsive-runtime.css`.
- Deps: react, framer-motion, @motionone/dom@10.13.1, lenis@1.1.2, react-router-dom. Run `npm install` first.
- Font file is already at `public/fonts/Dr-Boysk-DEMO-VERSION-BF695f1f3b93a77.otf` (still needs @font-face).

## Reference screenshots (docs/reference/)
- `home.webp` – cream (#FFFBEE-ish) page, burgundy (#650020-ish) services band + footer. Order: hero (dark top, red/green fashion image, stacked
  BRANDING / DESIGN / DEVELOPMENT / PHOTOGRAPHY / MARKETING, tagline "We build business solutions that drive real growth — efficient, scalable, and profit-focused."),
  (01) Our Commitment ("Consistent quality in every project, blending innovative Design", 3 counters: Client Revenue / Client Retention / Individuals Rate),
  brand logos strip, (02) Projects "Latest Works" 2x2 (Lunari Jewels – Brand Identity AI 2025, kaziCitas – Digital Agency 2025, The Podium – Street Dance 2025,
  Casa V Ramoneda – Spanish Hair 2025) + "VIEW ALL WORKS" button, (03) "Why Keffini?" 4 columns (Strategy & Research, Design & Prototype, Build, Test & Optimize,
  Launch & Support) + red texture image, (04) "Services" burgundy: Digital Marketing, Brand Identity, Software Development, UI/UX Design, each with tag pills,
  (05) FAQ accordion (5 questions), footer.
- `projects.webp` – "Selected Works" (Explore All Creations): 6 full-width cards with a label bar (category / title):
  Lunari Jewels – Brand Identity & Social Design; kazi Citas – Digital Agency; The Podium – Street Dance; Casa V Ramoneda – Spanish Family Cartel;
  Habana Barber & Spa – Brand Identity & Visual System; Wombman Africa – Brand & Packaging Design.
- `contact.webp` – "Let's Connect": hero image, form (Name, Email, Message, "Send a Message"), Address (reference screenshot says Nairobi, James Gichuru Rd.; the real address is Aqua Plaza, Murang'a Rd, Nairobi, per the user 2026-10-20), Contact (Hello@keffini.com),
  two photos "The Office / 2025" and "The Team / 2025", burgundy footer.
- `menu-overlay.png` – full-screen burgundy hamburger menu: logo, Email Hello@keffini.com, Phone +(254)794 388 578, Location Based in Nairobi, close X,
  huge "Keffini Creative Studio®" in Dr Boysk, live date/time, nav links Home / Projects / Services / Contact / FAQ with ↗ arrows.
- Notes: remove the "Made in Framer" badge and the edit pencil button from the port. Footer has a big scrolling marquee "KeffiniCreative® STUDIO / Design / Development".

## Port fixes (not in the Framer export)
- `_framer-runtime.js` was patched at the bottom: added `runTasksWithYield` / `runWithYield` shims (export was missing, Contact/Projects/Legal/ThankYou import them).
- Framer "Closed" FAQ variant names are inverted: use `variant="Desktop"`/`"Mobile"` for the collapsed state.
- Framer wrappers set inline `height` on their parent (Faq): wrap each Faq in its own div.
- `src/utils/effects/useScrollReveal.ts` reveals Framer appear-effect elements (inline opacity:0 + translate) on scroll. Use it on every page.
- Fonts: Outfit variable via `@fontsource-variable/outfit`; 'Inter'/'Inter Display' are aliased to Outfit in `src/styles/global.css`. Dr Boysk @font-face lives there too.
- Header + hamburger overlay are custom: `src/components/layout/Header.tsx`.
- Home placeholders still to replace: Latest Works images (CardWorks image prop `V6sx94wG_` not passed → default stock image), counter end values (120K+/95%/100% are guesses), Why/FAQ copy approximated.
- The browser pane can only screenshot ~580px wide; verify desktop with layout metrics or a real browser.
- Projects page: `Container.js`/`Container2.js` patched — `QueryData` now returns the static `__FRAMER_CMS_DATA__.k6LJv7gte` list (the Framer query engine threw "Invalid URL") and the CMS preload `.loader` was removed. Item fields: XG3otaDlZ slug, dAZk2Jaon title, XbJge9Fsp category, XpFWjsiiE image, y7hP7y7TX year. Images in `public/images/work/` are stand-ins (logos/posts), not the final cover banners.
- Contact page: `Contact2` + `Footer` + Header. Form submit is intercepted by `src/utils/contactForm.ts` (`attachContactForm`) → POSTs JSON {name,email,message} to `VITE_CONTACT_ENDPOINT` (see `.env.example`), or opens a mailto: draft to Hello@keffini.com if unset, then navigates to /thank-you. NOTE: do not name it `useXxx` and call it as a hook in a page — a hook version blew up with "Maximum call stack" in react-refresh on this Framer-heavy page.
- Phone variant of Contact2 stacks via `.framer-2x2bwp` override in `pages/contact.css` (Framer class hashes; re-check if the export is regenerated).
- Page screenshots: the in-app browser's screenshot frame is 1.5x the emulated viewport; click coordinates are in frame pixels.
- Project detail pages (`/projects/:slug`, `src/pages/ProjectDetail.tsx`): Framer `Detail` + `MoreWorks` (from the "Detail Project" zips) + Footer. Content in `src/data/projects.ts` (only Lunari has real copy; others are marked `placeholder: true`). Shared list in `src/data/projectRows.js` feeds Container, Container2 and MoreWorks (their CMS stubs import it; QueryData/loaders patched; card links patched to `/projects/<slug>`). Detail image slots: 1 hero, 2-4 first grid, 5-7 second grid, 8 closing banner. Placeholders in `public/images/placeholders/`.
- `src/utils/RouterGlue.tsx`: turns Framer `<a href="/...">` clicks into SPA navigation, handles #hash scroll and scroll-to-top on route change.
- Home hero = `src/components/home/HeroIntro.tsx` (+ `heroIntro.css`): Framer `Hero2` (3 stacked images) + custom WAAPI replay of its presence effects (delay/duration/y/scale from Hero2.js animation1-3), then frame expands full-bleed, list/tagline fade in, "Keffini"/"Studios" (Dr Boysk) slide in. Timings are the `setTimeout`s (3.0s / 4.1s / 4.6s) and CSS transitions. Matches the screen recording; the original Framer final state also had a gradient-wave moment that was NOT replicated. Old `Hero.js` is no longer used on Home.
- Home "Why Keffini" section is now the Framer `Why` component (has the video card; video is a remote framerusercontent mp4). My hand-built Cards version was removed.
- Home "(01) Our Commitment" image loop: Framer `ImageLoopCard` (5 variants/slots) cycled every 2s by `ImageLoop` in `pages/Home.tsx` with 6 photos from `public/images/loop/loop-1..6.jpg` (banana, pink visor duo, can-glasses, strawberry, red geisha, lips duo). All 5 slots are always passed so the component's stock photos never show; the slot being faded out keeps its old photo. HMR on Home.tsx can throw a react-refresh "Maximum call stack" error: do a full reload (it's dev-only).
- Lunari detail images: `public/images/lunari/` (poster hero, logo, new-collection, everyday-essentials, bags, pouches, boxes; closing banner reuses pouches; `shimmer-save.jpg` unused). Slot mapping in `src/data/projects.ts`. Reference layout: `docs/reference/project-detail-lunari*.webp`. Projects list/home card for Lunari now uses the poster.
- kazi Citas detail: real images in `public/images/kazicitas/*.webp`, copy in `src/data/projects.ts` (transcribed from a small screenshot; Timeline unknown = TBC). Reference: `docs/reference/project-detail-kazicitas.webp`. Remaining projects (Podium, Casa V Ramoneda, Habana, Wombman) still use placeholders.

- The Podium detail: images in `public/images/podium/`, copy in `src/data/projects.ts` (transcribed from a small screenshot, Year assumed 2025). Reference: `docs/reference/project-detail-podium.webp`. Still placeholder: Casa V Ramoneda, Habana Barber & Spa, Wombman Africa.

- Casa V Ramoneda detail: images in `public/images/casa/` (logo-gold.png unused; closing banner reuses the Nobel ad since the tins crop was not supplied), copy transcribed from a small screenshot (Timeline TBC). Reference: `docs/reference/project-detail-casa.webp`. Still placeholder: Habana Barber & Spa, Wombman Africa.

- Home "Rate Card" section (`RateCard.js`, id `rates`) sits between Services and FAQ. Phone variant stacks its plan/onboarding cards via `.framer-146gqai/.framer-uu27qt` overrides in `pages/home.css`. Its copy contains a different contact email (keffinicreativestudio@gmail.com) and address (Aqua Plaza, Murang'a Rd) than the rest of the site (Hello@keffini.com): confirm which is right.

- Latest Works hover (Home): Framer shows a centred white pill with the category (e.g. "Full Digital Branding") on card hover; the motion variant that drives it does not fire in the port, so `pages/home.css` shows `.framer-f25iei` on `a:hover` with pill styling.

- Projects page / "More works" cards (Card/Works Wide, class `.framer-yAaoZ`): hover zooms the thumbnail 1.1x (CSS in `src/styles/global.css`, the motion variant does not fire in the port) and the caption bar slides up (class-based, already worked; transition added).

- Latest Works hover (final, per recording): centred full-width white band across the card with the project category in black (band bg + text reveal done in `pages/home.css`; text uses mix-blend-mode difference). Category text comes from `getProject(slug).category`. The Framer site also shows a trailing black dot cursor everywhere: NOT implemented. Podium year is 2026 (seen on the live Framer site).

- Cursor dot: `src/components/layout/CursorDot.tsx` (mounted in `App.tsx`): 12px dot that trails the mouse (lerp 0.16), mix-blend-mode difference, hidden on touch devices, no lag with prefers-reduced-motion. Native cursor is kept. (Supersedes the "not implemented" note above.)

- Habana Barber & Spa detail: images in `public/images/habana/` (hero/cover = logo on white; `spa-services.jpg` used for the closing banner), copy transcribed from a small screenshot (Timeline TBC). Reference: `docs/reference/project-detail-habana.webp`. Only Wombman Africa is still placeholder.

- Wombman Africa detail: images in `public/images/wombman/` (hero/cover = beach trio with sky), copy transcribed from a small screenshot (Timeline TBC). Reference: `docs/reference/project-detail-wombman.webp`. All six project pages now have real images; Lunari alone has verified copy, the rest are transcribed from screenshots.

- Ivory Horizons Tours (newest project, added 2026-10-06): images in `public/images/ivory/`, first entry in `PROJECTS` (data/projects.ts) and `PROJECT_ROWS`. Intro/year/industry/timeline come from the user's Framer editor screenshot (`docs/reference/project-detail-ivory-editor.png`); section copy is written from the posters. The Home "Latest Works" grid (`WORKS` in `pages/Home.tsx`) shows the 4 newest projects, so Casa V Ramoneda moved out of it (still on /projects). To feature a new project: add it first in PROJECTS + PROJECT_ROWS and in WORKS, dropping the oldest card.

- Battlezone Kenya (BZK, newest): multi-chapter case study rendered by `src/pages/StoryDetail.tsx` (used when a project has `chapters`; reusable for other storyboard projects). Images `public/images/bzk/`; copy from the Framer editor screenshots (`docs/reference/bzk-editor-*`). Chapters 04 (merch tees) and 05 (winner plaques) are placeholders awaiting images. Home Latest Works now: BZK, Ivory, Lunari, kazi (Podium dropped off the grid).

- BZK chapters 04 (3 tee mockups: `merch-*.jpg`) and 05 (4 winner plaques: `plaque-*.webp`) now have real images; no placeholders left on that page.

- "Handles Link" hover (from recording): pill fills black, label + arrow turn cream (`.project-detail a.framer-j01zZ` in `pages/projectDetail.css`, `.story__btn` in `pages/storyDetail.css`). Wombman's live Handles Link on Framer points to https://www.instagram.com/_wombman/ (not yet set here).

- Foundations of Movement (F.O.M. Studio, newest): 8-chapter `StoryDetail` project, images + `merch-tee.mp4` (compressed 2026-11-26 from 27 MB 2160x2698 to 1.6 MB 1080x1350: H.264 CRF 23, preset slow, faststart, no audio; lazy `preload=none`; poster = the 1200px copy via `sizedCopy`) in `public/images/fom/`. Copy written from the posters. Home Latest Works now: F.O.M., BZK, Ivory, Lunari (kazi Citas dropped off the grid). Chapters can have an optional `video`.

- Squeaky Clean (cleaning company; logo + thank-you cards + poster): `StoryDetail` project, images in `public/images/squeaky/`, cover/hero = Q icon on foam. Copy written from the artwork; Year/Timeline unconfirmed. IG link guessed from the card handle @Squeakyclean_. Home Latest Works now: Squeaky Clean, F.O.M., BZK, Ivory (Lunari dropped off the grid). StoryDetail grids support cols 1-4.

- Covers: Projects list, "More works" and Home Latest Works cards now read the cover from `PROJECT_ROWS[].XpFWjsiiE` (not the project's hero `images[0]`), so a cover can differ from the page header. F.O.M. cover = its logo (`fom/logo.png`); header stays the banner.

- Projects page filter (All / Design / Web Development, `?type=design|web`): Design = the Framer `Container` list, Web = `components/home/WebProjects.tsx` (browser-frame live-site showcases from `src/data/webProjects.ts`, link out in a new tab, no case-study page). Harry's two sites: Bills On Solar, Standout Growth (screenshots in `public/images/web/`). `keffini-project.zip` (Oct 7) is an OLDER snapshot: only these two projects were taken from it.

- Ivory Horizons Tours is now a 7-chapter `StoryDetail` project (branding first: logo, cards, roll-ups, vehicle, umbrellas, merch; social media last with 3 posters). Cover stays the elephant-skin logo; page hero = logo on brown. Old social images remain in `public/images/ivory/`; `ready-for-kenya`, `explore-deeper`, `day-9-10-maasai`, `journal-cover` are no longer used on the page.

- Home brands ticker (`Brands.js`): Ivory Horizons logo added as a last Image child (`.kc-brand-ivory`, `public/images/ivory/logo-transparent.png`). Second hand-edit in a generated file besides the runtime/CMS patches; re-apply if Brands is re-exported.

- Home brands ticker: Squeaky Clean, F.O.M. Studio, Cleophas & Associates and Ivory Horizons logos (`public/images/brands/`) added in `Brands.js` (`.kc-brand--*`, greyscale filters in `styles/global.css`; Cleophas uses invert+grayscale because its lettering is white).

- StarCall Phones (branding + app dev; Lipa Mdogo Mdogo phone seller): 7-chapter `StoryDetail`, images `public/images/starcall/`, Handles Link https://starphones.co.ke, Play Store link in chapter 07 (new chapter `link` field). No app screenshots yet. Listed on the Projects page only (user asked: not on the Home Latest Works grid, which stays Squeaky Clean, F.O.M., BZK, Ivory).

- Home Latest Works order (user-set): BZK, Squeaky Clean, F.O.M., Ivory (`WORKS` in pages/Home.tsx).

- Hero wave-gradient shader restored: `components/home/WaveGradient.tsx` (WebGL2, half-res, pauses off-screen) runs the exact fragment shader + settings from the original Framer `Hero.js` (`waveShader.ts`), fades in behind the photo when the hero expands; the photo is masked toward the left so the waves show through (my reading of the recording, tune the mask in heroIntro.css).

- Lenis smooth scroll: `src/utils/SmoothScroll.tsx` (mounted in App.tsx, instance on `window.__lenis`, off for reduced-motion). It also owns scroll-to-top on every route change (retries while Framer content lays out) and #hash scrolling; RouterGlue only handles link clicks now. Home counters use flex + per-counter min-widths (auto grid overlapped labels).

- Favicon: `public/favicon.svg` (maroon KF mark, from Downloads/Kf Maroon Favicon@2x.svg) linked in index.html; theme-color #65001e.

- Page transition (from the user's "Blinds" recording): `src/utils/PageTransition.tsx` (+ `pageTransition.css`, mounted in App.tsx). 12 horizontal bars grow from thin lines to a flat colour (top bar first), route swaps under it, bars thin out top-to-bottom to reveal. Colours cycle yellow #FFDE59 → green #118A4C → blue #277ABC → maroon #65001E (`TRANSITION_COLORS`, one per navigation; pin per page by changing `setColor`). `RouterGlue` and the contact-form redirect call `transitionTo(href)`; same-page/hash-only links and reduced-motion skip it; browser Back/Forward get an instant cover + reveal so the new page never flashes. Lenis is stopped while it runs. Timings are the constants at the top of the file.

- Custom package brief: the Rate Card's "Custom package available" card (Framer link to "./", `[data-framer-name="Custom Package"]`) is intercepted in `pages/Home.tsx` (`onClickCapture` on `#rates`) and opens `components/home/CustomPackageBrief.tsx` (+ css): 7-step full-screen onboarding (brand, goal, platforms, content, pace + assets, budget + start, contact). Questions mirror the Rate Card plans (2/3/4 platforms, 20/30/daily posts, KES 40k/50k/80k). Data-driven `STEPS` array at the top. Draft kept in sessionStorage, Esc closes, Lenis stopped while open. "Send brief" uses `utils/enquiry.ts` `submitEnquiry` (POST to `VITE_CONTACT_ENDPOINT`, else mailto: draft to Hello@keffini.com); "Send on WhatsApp instead" opens wa.me with the brief pre-filled. The card's CTA label is a `::before` (Framer uses `::after` for the border).
- WhatsApp (+254 112 896216 = `254112896216`, constants + `waLink()` in `utils/enquiry.ts`): deliberately NO floating button. Touchpoints: hamburger menu info list (stays visible on phones), `components/layout/WhatsAppStrip.tsx` on the Contact page above the footer, and the brief's last step / success state. To add elsewhere, reuse `WhatsAppStrip` or `waLink()`.
- WhatsApp is always green: `--kc-wa` #0F7A43 (palette green #118A4C darkened to pass AA on cream) and `--kc-wa-light` #4CC77E for burgundy backgrounds (menu, brief aside), both in `styles/global.css`. Used for the dot + label on every WhatsApp entry point and the brief's "Continue on WhatsApp" button.
- Client forms delivery (supersedes the mailto fallback notes above): `utils/enquiry.ts` `submitEnquiry` POSTs JSON to FormSubmit (`https://formsubmit.co/ajax/keffinicreativestudio@gmail.com`, `INBOX_EMAIL`) unless `VITE_CONTACT_ENDPOINT` overrides it. Used by the Contact page form (`utils/contactForm.ts`) and the custom package brief. First submission after deploy triggers FormSubmit's one-time activation email to the inbox (click it). The brief sends labelled rows (Brand, Goal, Platforms...) as a table email; reply-to is the client's `email`. On failure the brief shows an inline error with WhatsApp / Hello@keffini.com fallbacks; the contact form alerts. The brief's success screen recaps the answers and offers "Continue on WhatsApp".

- Footer / Framer page links: `src/utils/FramerRoutes.tsx` (wraps App) supplies Framer's route table (`RouterAPIProvider`, exported by a patch at the bottom of `_framer-runtime.js`) mapping webPageIds to paths: augiA20Il `/`, hxLZfYJsa `/projects`, qJ4Vqcweh `/contact`, ek3jk_5za `/thank-you`, AkY25b8zJ `/404`, J9I54g36o `/projects/:slug`, NG0xugzUy `/legal/:slug`. Before this every footer/CTA link rendered with no href. Footer credit link "ChristophUXDesigns" still has no URL.
- Legal pages: `pages/LegalPage.tsx` renders the Framer `Legal` with copy from `src/data/legal.tsx` (Privacy `/privacy` = `/legal/privacy-policy`, Terms `/terms` = `/legal/terms-and-conditions`). The copy is a DRAFT written from what the site does (FormSubmit, NVIDIA NIM chat, Vercel, WhatsApp): have it reviewed before relying on it. `pages/legal.css` makes the fixed 800x1320 Framer body reflow.
- 404 = Framer `Numbers` (`components/framer/Numbers.js`, 3D photo carousel with stock images) + Header + Footer in `pages/NotFound.tsx`; also served at `/404`. `Contact2.js` mailto patched from hello@brog.com to Hello@keffini.com.

- Favicon (supersedes the earlier favicon note): `public/favicon.svg` is the square maroon KF mark ("Favicon Keffini.svg"); PNGs (48/96/192, apple-touch 180, icon-512) and a multi-size `favicon.ico` were rendered from it (sharp + png-to-ico, run from a scratch dir) and linked in `index.html`. Google wants a crawlable favicon in multiples of 48px, so it can take days/weeks to replace the globe in search results.
- Live domain: the site is served at https://www.keffinicreativestudio.com (Vercel). `keffini.com` does NOT resolve (only used for the Hello@keffini.com mailbox). All canonicals, og:url, JSON-LD, sitemap, robots and llms files now use the www.keffinicreativestudio.com origin; if the primary domain changes, search-and-replace that origin.

- Home Services: `components/home/ServicesList.tsx` renders the Framer `ServiceList` (01-04) plus extra cards from `EXTRA_SERVICES` (05 Printing Services: bulk/uniforms/large-format; 06 Marketing Services: offline marketing and activations), using the Service Card that `ServiceList.js` now also exports as `ServiceCard` (third hand-edit in a generated file: re-add the named export if ServiceList is re-exported). Each card takes up to 6 tags. Both services are also in the Home JSON-LD.
- Phone consistency: the call number everywhere is +(254)794 388 578 (navbar menu, Footer, Rate Card footer line, Contact, legal, JSON-LD). `RateCard.js` was hand-edited (its footer line said 0112 896216). +254 112 896 216 is used ONLY as the WhatsApp number (`utils/enquiry.ts`), labelled as WhatsApp.
- Digital Marketing card (01) tags were hand-edited in `ServiceList.js` (client asked to see "Social Media Management"): Social Media Management, Social Media Strategy, Content Creation, Paid Advertising, Campaign Strategy, Audience Targeting ("Visual Consistency" dropped, max 6 tags).
- mDarasa (web redesign case study, `/projects/mdarasa`): `StoryDetail` project in `PROJECTS` (NOT in PROJECT_ROWS, so it is not in the Design list; Timeline TBC, year 2026 assumed). Its card is in `data/webProjects.ts` (Web Development filter) with `page: '/projects/mdarasa'` so it opens the case study instead of the live site; cover = `public/images/mdarasa/cover.jpg` (from Downloads/mDarasa web@2x.png). Chapter 01 uses the new chapter field `beforeAfter: {before, after, poster, url}` rendered by `components/projects/BeforeAfter.tsx` (small auto-scrolling Before frame of the old full-page screenshot + large landscape After video that autoplays muted only while on screen, pause button, reduced motion = paused). Projects can set `linkLabel` (here "Visit live site") instead of "Handles Link". The user's before screenshot is only 372x2000, which is why the Before frame is kept small. Ticker logo: `public/images/brands/mdarasa.png` (RBlack version, greyscale, `.kc-brand--md`) added in `Brands.js` after Ivory.
- mDarasa After video (`public/images/mdarasa/after.mp4`) was rendered frame by frame, not with a live screen recorder (live capture got 2 fps on this laptop): playwright-core + installed Chrome, Playwright `page.clock` freezes JS time while CSS/WAAPI animations are paused and stepped per frame, 1440x900 capture -> ffmpeg H.264 1280x800 30fps CRF 23 (~3.6 MB for 34 s). Re-encoded 2026-11-26: `after.mp4` = CRF 28 preset veryslow (1.37 MB), plus `after-720.mp4` (720x450 CRF 25, 0.81 MB) served to screens under 900px via the `afterSmall` field (`<source media>`; full size is listed first so browsers that ignore `media` take it). VP9 WebM was tested and not smaller at equal quality. The script lived in the session scratchpad (`rec/render.js`), not the repo; re-create it to record another site.

- Responsive images (site-wide, for mobile speed): `python3 scripts/optimize-images.py` (Pillow; no args = every raster under `public/images`, or pass paths; `--avif` adds AVIF copies) writes `<name>-<w>.webp` (480/828/1200/1600/2400, never upscaled, dropped if not smaller than the original, alpha kept) and records them in `src/data/responsiveImages.json` (`w,h` original size, `s` widths, `a` AVIF). Lookup + `capSizes` (caps 3x phones at 2x density) in `src/utils/responsiveImages.ts`. Consumers: `components/common/ResponsiveImg.tsx` (`<picture>`, needs a `sizes` string matching the CSS width; used by StoryDetail hero/grids/banners, Home photo loop, WebProjects, BeforeAfter) and a patch in `_framer-runtime.js` `StaticImage` (every Framer image with a local `/images/...` src gets the WebP srcset; 4th runtime patch, re-apply if the runtime is regenerated). `picture > source { display:none }` in global.css stops the sources becoming grid cells. **Run the script after adding any image.** Home photo loop mounts photos one step ahead (current + next) instead of all six. Measured on an iPhone 13 viewport: images on Home/Projects/BZK/Lunari/Ivory/mDarasa/Contact went from 20.4 MB to 4.5 MB.
