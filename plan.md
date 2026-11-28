# Phase 3 — Technical & Design Plan: Kalis Portfolio

> **Status:** Draft untuk review & persetujuan (HARD STOP aktif — belum ada setup Next.js atau kode komponen).  
> **Target Workspace:** `d:\laragon\www\Portofolio-kalis`  
> **Target Domain:** `yewu.biz.id` (self-hosted lokal; `skansaba.dev` akan dipindah ke subdomain)

---

## 1. Identity & Content Truth (Verified from Answers + Assets)

- **Display Name / Title:** `Kalis` — Tab title: `Kalis — IT Software Engineer` (full name: **Kalis Lintang**)
- **Location & Education:** Bantul, Yogyakarta, Indonesia · **SMK Negeri 1 Bantul** (Software Engineering / Rekayasa Perangkat Lunak, 2025–present)
- **Raw Voice Anchor:** IT software engineer in Yogyakarta who builds practical apps to solve everyday problems and make daily workflows more productive; hands-on experience in backend development, system automation, and full-stack web applications.
- **Language:** English (single-language, active voice, answer-first, zero AI clichés or decorative emojis).
- **Primary Visitor Funnel:** Hero (instant clarity) -> **Selected Work (3 projects + `/work/[slug]` detail)** -> Experience, Milestones & Stack -> **Direct Email CTA (`kalislintang88@gmail.com`)** for full-time / freelance inquiries, plus quick access via `⌘K`.
- **Contact & Links:**
  - Email: `kalislintang88@gmail.com`
  - GitHub: `https://github.com/yewuui`
  - LinkedIn: `https://www.linkedin.com/in/kalis-lintang-798519450` (verified from `Profile (1).pdf`)
  - Instagram: `@kalis_lp`
  - Status: `Available for freelance projects & full-time roles (2026)`
- **Verified Local Assets (to be copied into `public/` only after approval):**
  - Portrait cutout: `D:\laragon\www\Portofolio-kalis\kalis-no-bg.png` (`411×419 px`, transparent PNG — displayed at crisp native scale `280–340px` inside an architectural surface frame in `#about`, never upscaled in Hero).
  - Project 1 screenshot: `C:\Users\kalis\Pictures\Screenshots\Screenshot 2026-11-27 171622.png` (`1916×945 px`, wide desktop UI of **SKANSABA.DEV**).
  - Project 2 screenshot: `C:\Users\kalis\Downloads\WhatsApp Image 2026-11-27 at 5.18.33 PM.jpeg` (`720×1600 px`, portrait mobile UI of **GateTap**).
  - Resume PDF: `C:\Users\kalis\Downloads\Profile (1).pdf` (`32.4 KB` -> copied to `public/cv/Kalis-Lintang-CV.pdf`).
  - Logo / Favicon: Custom sharp geometric SVG monogram `K` (designed from scratch in code, zero external image dependency).

---

## 2. Visual System Specification (`DESIGN.md` Blueprint)

Saat eksekusi dimulai, token di bawah akan dituliskan ke `DESIGN.md` dan divalidasi dengan `npx -p @google/design.md designmd lint DESIGN.md`.

### 2.1 Color Strategy (Dual Solid Themes — Zero Gradients, Zero Blur/Glass)

Menggabungkan kedua preferensi warna kamu menjadi satu sistem tema yang kohesif dan lolos WCAG AA/AAA:

| Role Token | Light Mode (Default) | Dark Mode (Toggle) | Contrast & Purpose |
|---|---|---|---|
| `--bg-ground` | `#F4F3EF` (Warm Limestone Paper) | `#111110` (Architectural Obsidian) | Primary solid canvas |
| `--bg-surface` | `#EAE8E1` (Elevated Paper) | `#1B1B19` (Matte Charcoal) | Cards, code/spec blocks, portrait plate, `⌘K` panel |
| `--bg-subtle` | `#E1DED5` (Muted Stone) | `#242320` (Raised Charcoal) | Hover rows, active table bands |
| `--ink-primary` | `#141413` (Carbon Ink) | `#ECEAE4` (Bone White) | Headings & primary copy (`16.8:1` light / `15.8:1` dark) |
| `--ink-secondary` | `#57554F` (Muted Graphite) | `#A19E95` (Warm Ash) | Metadata, secondary copy (`6.6:1` light / `6.8:1` dark) |
| `--border-hairline` | `#D4D1C7` | `#2C2B28` | `1px solid` structural borders & row dividers |
| `--accent` | `#C83E2B` (Vermilion Terracotta) | `#D9A404` (Warm Ochre) | Primary CTA, focus rings, active markers (`5.1:1` light / `8.7:1` dark) |
| `--accent-ink` | `#F4F3EF` | `#111110` | Text inside filled `--accent` buttons (`5.1:1` / `8.7:1`) |
| `--accent-hover` | `#A83121` | `#E8B61A` | Button hover fill step |

- **Browser Surfaces:** Custom `::selection` (accent background + `--accent-ink`), square thin scrollbar, `2px solid var(--accent)` focus-visible outline (`outline-offset: 2px`), `font-variant-numeric: tabular-nums` on years, clock, coordinates, and metrics.

### 2.2 Geometry & Elevation
- **Radius:** `0px` (`rounded-none`) across buttons, frames, preview stages, cards, inputs, badges, and `⌘K` modal.
- **Separation:** `1px solid var(--border-hairline)` + solid ground shifts. Zero drop-shadow blobs, zero `backdrop-blur`, zero neon glow, zero transparent glass overlays.

### 2.3 Typography Specification (`next/font/google`, Non-Cliché Pairing)
Semua font di bawah bebas dari daftar *AI default* (`Inter`, `Space Grotesk`, `Outfit`, `Plus Jakarta Sans`, `DM Sans`, `Playfair`).

| Role | Font Family | Weights | Size / Scale | Line-Height / Tracking | Usage |
|---|---|---|---|---|---|
| Display (`--font-display`) | **Archivo** | `600`, `700`, `800` | `h1`: `clamp(2.75rem, 6.2vw, 5.25rem)`<br>`h2`: `clamp(1.75rem, 2.8vw, 2.5rem)`<br>`h3`: `clamp(1.25rem, 1.8vw, 1.625rem)` | `0.96–1.15`<br>`-0.03em` to `-0.02em` | Hero display, section & project titles (`text-wrap: balance`) |
| Body (`--font-sans`) | **Public Sans** | `400`, `500`, `600` | Lead: `1.125rem` (`18px`)<br>Body: `1rem` (`16px`) | `1.55–1.65`<br>`0em` | Paragraphs, case studies, descriptions (`max-w-[65ch]`, `text-wrap: pretty`) |
| Technical (`--font-mono`) | **JetBrains Mono** | `400`, `500` | `0.8125rem–0.875rem` (`13–14px`) | `1.4`<br>`0em`, `tabular-nums` | Strictly years, stack labels, `⌘K` hints, live clock, SVG coordinates |

- **Discipline Rules:** Minimum readable text `13px` (never `10–11px` micro-text). No cliché eyebrows/kickers above headings. No arbitrary `01 / 02 / 03` numbering unless used as structured index metadata inside the Work table.

---

## 3. Page & Information Architecture

```mermaid
flowchart TD
    Root["/ (Home — Editorial Portfolio)"] --> Nav["Sticky Opaque Header (Monogram K · Work · About · Contact · ⌘K · Theme)"]
    Root --> Hero["1. Hero (100svh) — Answer-first Headline + Signature A (Interactive SVG Field) + Primary CTAs"]
    Root --> Work["2. Selected Work (#work) — 3-Project Index + Signature B (Sharp Clip-Path Preview Stage)"]
    Root --> About["3. About & Milestones (#about) — Portrait Plate (native scale) + Bio + Timeline + Stack Matrix"]
    Root --> Contact["4. Contact & Footer (#contact) — Direct Email + Copy Action + CV PDF + Socials"]
    Work --> Case1["/work/skansaba-dev (Case Study)"]
    Work --> Case2["/work/gatetap (Case Study)"]
    Work --> Case3["/work/<project-3> (Case Study — confirm Q1)"]
    Nav --> Cmd["⌘K Command Palette (Jump · Copy Email · CV · Theme · Blueprint Mode)"]
    Cmd --> Blueprint["Blueprint Grid Overlay (Easter Egg C)"]
```

### Section-by-Section Layout Plan

1. **Header (`Navbar`):**
   - `position: sticky; top: 0; h-[64px]`, opaque `--bg-ground` + `1px solid var(--border-hairline)` bottom line (no blur, no shrink-on-scroll jump).
   - Left: Sharp geometric SVG monogram **`K`** + `KALIS`.
   - Center/Right: `Work`, `About`, `Contact` (1-word links with left-to-right drawn underline), `⌘K` button (`border-hairline`, mono hint), Light/Dark toggle button.
   - Mobile (`< 768px`): Monogram left, `⌘K` + theme toggle + `Menu` button right (full-screen solid menu sheet, `48px+` touch targets).
2. **Hero (`100svh` — Full First Viewport):**
   - Top metadata rail: `Yogyakarta, ID` · live `WIB` clock (`tabular-nums`) · solid square availability indicator (`Available for 2026 roles`).
   - Headline (`h1`, max 2–3 lines, answer-first): direct statement of who Kalis is and what he builds (backend systems, full-stack web apps, and practical mobile tools).
   - Action row (max 2 buttons): Primary solid `--accent` button (`Email Me` / `View Selected Work`) + Secondary bordered button (`Download CV`).
   - Right / Lower architectural stage: **Signature Interaction A** — crisp SVG architectural coordinate canvas & pointer-tracking crosshair + structural geometry ticks (zero WebGL, zero React state per frame).
3. **Selected Work (`#work`):**
   - Editorial 2-zone asymmetric layout on desktop:
     - **Left (7 cols):** Structured hairline rows for the **3 featured projects** (Year · Project Name · Role · Stack · 1-sentence concrete problem/outcome + arrow affordance).
     - **Right (5 cols, sticky inside section):** **Signature Interaction B** — Adaptive Architectural Preview Stage using sharp polygonal `clip-path` transitions (`320ms`). Respects native media aspect ratios:
       - **SKANSABA.DEV:** Wide desktop browser frame (`16:8` / `2:1` matching `1916×945` screenshot).
       - **GateTap:** Crisp architectural mobile frame centered on solid `--bg-surface` grid stage (`9:20` matching `720×1600` screenshot — zero ugly cropping!).
       - **Project #3:** Adaptive frame matching its media (or clean architectural schematic if code-only).
   - Mobile (`< 1024px`): Stacked sharp project blocks with full-bleed crisp media frames (tap directly opens `/work/[slug]`).
4. **About, Milestones & Stack (`#about`):**
   - **Row 1 (Identity):** Compact architectural portrait card displaying `kalis-no-bg.png` at native crisp scale (`~300px` wide) over solid `--bg-surface` + `1px` border + subtle corner registration marks, paired with concise 2-paragraph bio written in Kalis's real voice.
   - **Row 2 (Milestones & Experience Table):** Clean horizontal-rule list (`1px solid var(--border-hairline)`), no repetitive boxes:
     - `2025–Present` — **SMK Negeri 1 Bantul** · Software Engineering (RPL) Student
     - `2025–2026` — **SKANSABA.DEV** · Core Backend, Logic & QA Engineer (School Department Portal)
     - `2025` — **Dewan Tonti SMKN 1 Bantul** · Organizational Leadership & Team Coordination
     - `2025/2026` — **JHIC — Universitas Negeri Yogyakarta** · Web Development Semi-Finalist (1 step from Grand Final)
     - `2026` — **Google DevFest 2026** · Participant & Community Builder
   - **Row 3 (Tech Stack Matrix):** 3 disciplined hairline columns (zero fake skill percentage bars!):
     - *Backend & Data:* `PHP`, `Laravel`, `Blade`, `MySQL`, `C#`
     - *Frontend & Mobile:* `Next.js`, `React`, `Tailwind CSS`, `Flutter`, `Dart`
     - *Tools & Craft:* `Visual Studio`, `Git`, `QA Testing`, `System Automation`
5. **Contact & Footer (`#contact`):**
   - Single closing band: direct headline ("Need an engineer who ships practical software?"), large interactive email link (`kalislintang88@gmail.com`) paired with instant **Copy Email** button (`150ms` check swap), CV download link, and social links (`GitHub`, `LinkedIn`, `Instagram`).
6. **Case Study Page (`/work/[slug]`):**
   - Clean editorial reading column (`max-w-[72ch]` prose + full-width media showcase):
   - Back link (`← All Work`), Answer-first summary (Problem, Role, Stack, Live/Repo links), high-res media showcase in aspect-accurate frame, Engineering Breakdown (Backend/Logic/QA details for `SKANSABA.DEV`; local network gateway detection & profile workflow for `GateTap`), and Next Project footer row.

---

## 4. Technical Stack & Directory Structure

- **Framework:** Next.js (App Router) + React + TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 + CSS Custom Properties (`src/app/globals.css`) synced 1:1 with `DESIGN.md`
- **Animation:**
  - `motion` (`motion/react`) — spring/ease UI micro-interactions, `⌘K` modal, theme/copy states, `clip-path` preview orchestration
  - `gsap` — single lightweight hero entrance timeline + optional SVG coordinate interpolation (strictly `transform`/`opacity`/`clip-path`)
- **Icons:** `lucide-react` (`strokeWidth={1.5}`, consistent `16px`/`20px` sizes, zero emojis)
- **Command Palette:** Lightweight accessible custom dialog (full keyboard nav: `⌘K` / `Ctrl+K`, `↑`/`↓`, `Enter`, `Esc`, focus trap, zero heavy bloat)

```text
d:\laragon\www\Portofolio-kalis\
├── DESIGN.md                           # Machine-readable + prose design system (linted via @google/design.md)
├── next.config.ts                      # Configured per hosting choice (static export vs standalone)
├── public/
│   ├── cv/Kalis-Lintang-CV.pdf         # Copied from Downloads/Profile (1).pdf
│   └── images/
│       ├── kalis-portrait.png          # Copied from kalis-no-bg.png
│       ├── skansaba-dev.png            # Copied from Screenshot 2026-11-27 171622.png
│       └── gatetap-mobile.jpeg         # Copied from WhatsApp Image 2026-11-27...
└── src/
    ├── app/
    │   ├── layout.tsx                  # Archivo + Public Sans + JetBrains Mono + Theme script (no flash)
    │   ├── globals.css                 # Theme tokens, sharp resets, browser surface theming, reduced-motion
    │   ├── page.tsx                    # Main portfolio page
    │   ├── not-found.tsx               # Sharp architectural 404
    │   └── work/[slug]/page.tsx        # Static-generated project case study pages
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.tsx              # Sticky opaque bar, monogram, nav links, ⌘K trigger, theme toggle
    │   │   ├── Footer.tsx              # Unified closing band + direct email + links
    │   │   ├── ThemeProvider.tsx       # Light/Dark state + localStorage + no-FOUC init
    │   │   └── BlueprintOverlay.tsx    # Easter Egg C: 12-column architectural wireframe & dimension HUD
    │   ├── sections/
    │   │   ├── HeroSection.tsx         # 100svh viewport + live WIB clock + CTAs
    │   │   ├── SelectedWorkSection.tsx # Editorial index + adaptive preview stage
    │   │   ├── AboutSection.tsx        # Portrait plate + bio + milestones + stack matrix
    │   │   └── ContactSection.tsx      # Direct inquiry block + copy-to-clipboard
    │   └── interactive/
    │       ├── KalisMonogram.tsx       # Custom sharp geometric SVG logo & favicon source
    │       ├── HeroVectorField.tsx     # Signature A: SVG crosshair/grid cursor telemetry (zero React rerenders)
    │       ├── ProjectPreviewStage.tsx # Signature B: sharp clip-path preview switcher (desktop/mobile frames)
    │       ├── CommandPalette.tsx      # Utility C: ⌘K navigation, copy email, theme switch, Blueprint toggle
    │       └── CopyEmailButton.tsx     # Instant 150ms glyph swap + accessible live announcement
    └── data/
        ├── profile.ts                  # Identity, links, availability, WIB timezone
        ├── projects.ts                 # Typed project data + case study sections
        └── experience.ts               # Milestones, education, competitions, grouped stack
```

---

## 5. Animation & Performance Strategy (80/20 Budget)

- **Hard Frame Budget:** ≤ `8ms` per frame (120Hz target). Animate **only** `transform`, `opacity`, and lightweight `clip-path`. Strictly **no** `transition: all`, no animated `width`/`height`/`margin`/`padding`, no `setState` inside `pointermove` or `scroll`, no scroll-jacking library.
- **80% Functional Micro-Interactions:**
  - Hero one-time masked line reveal on load (`~800ms`, `cubic-bezier(0.22, 1, 0.36, 1)`), skipped instantly under `prefers-reduced-motion`.
  - Button hover/press (`150ms` / `90ms`, `translateY(-1px)` hover, `scale(0.985)` press), arrow shift (`translateX(3px)`), link underline draw (`scaleX(0 -> 1)`).
  - Copy Email feedback swap (`150ms`), `⌘K` open/close (`180ms` / `120ms`).
- **20% Signature Interactions (Honoring `ABC` cleanly without bloat):**
  1. **Signature A (`HeroVectorField`):** Architectural SVG coordinate reticle & grid ticks in Hero that track cursor smoothly via direct SVG/DOM `ref` transform + live `X/Y` mono readout (pauses/hides cleanly on touch devices & reduced motion).
  2. **Signature B (`ProjectPreviewStage`):** Hovering or keyboard-focusing a project row wipes the preview stage via sharp `clip-path: inset(...)` (`320ms`, exponential ease-out) while adapting frame geometry cleanly between wide desktop (`SKANSABA.DEV`) and tall mobile (`GateTap`).
  3. **Utility + Easter Egg C (`⌘K` + Blueprint Mode):** `⌘K` palette provides instant navigation, email copy, CV download, Light/Dark toggle, and a **Toggle Blueprint Mode** action that renders crisp architectural 12-column guides and section measurements across the viewport.

---

## 6. Verification Plan (Executed Before Hand-Off)

1. **Design Token Lint:** `npx -p @google/design.md designmd lint DESIGN.md` — 0 errors, WCAG contrast verified for both Light & Dark tokens.
2. **Type & Build Verification:** `npx tsc --noEmit && npm run build` — zero TypeScript, ESLint, or Next.js build errors.
3. **Real Browser Visual & Functional Audit:** Render production build at `1440×900`, `1024×768`, `768×1024`, and `390×844` in both Light & Dark modes:
   - Hero fits `100svh` cleanly with zero next-section intrusion or overflow.
   - Portrait (`411×419`) renders sharp at native scale without pixelation; desktop (`SKANSABA.DEV`) & mobile (`GateTap`) screenshots render uncropped.
   - Keyboard-only check (`Tab`, `Skip to content`, `⌘K`, `Esc`, Blueprint toggle, Copy Email).
   - `prefers-reduced-motion: reduce` verified clean.

---

## 7. Open Questions (Konfirmasi Singkat Sebelum Eksekusi)

1. **Proyek #3 (untuk melengkapi "3 proyek terbaik"):**
   - Saat ini sudah terdata **(1) SKANSABA.DEV** dan **(2) GateTap**.
   - Proyek #3 mau diisi apa?
     - **Opsi A:** Karya WebDev **JHIC UNY** (tulis nama aplikasinya + 1 kalimat masalah/fiturnya + path screenshot jika ada)
     - **Opsi B:** **Bot Automation** dari GitHub-mu (`github.com/yewuui/Bot`, Go, live di `bot-yewu1.vercel.app` — sebutkan fungsinya dalam 1 kalimat)
     - **Opsi C:** **NusantaraFarm** (`github.com/yewuui/NusantaraFarm`) atau proyek lain yang kamu pilih
2. **Mode Hosting di Laptop (`yewu.biz.id`):**
   - `yewu.biz.id` saat ini jalan lewat **Laragon (Apache/Nginx serve folder statis)** -> kita set Next.js `output: "export"` (tinggal arahkan DocumentRoot ke folder `out/`), **ATAU** lewat **Node.js server + reverse proxy/tunnel** -> kita set `output: "standalone"` (`npm run start`)?
3. **Konfirmasi Cepat Sosial & Detail:**
   - Benar `@yewuui` = GitHub, `@kalis_lp` = Instagram (atau X juga?), dan LinkedIn pakai `linkedin.com/in/kalis-lintang-798519450`?
   - Tahun event **JHIC UNY** dan **GateTap** itu `2025` atau `2026`?
   - Tema ganda (**Light default `#F4F3EF` + `#C83E2B`**, **Dark toggle `#111110` + `#D9A404`**) sudah sesuai?
