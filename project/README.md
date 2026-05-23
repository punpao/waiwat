# วัยวัฒน์ (Waiwat) Design System

> A civic-tech platform that transforms elderly wisdom into living AR heritage — rewarding elders with **Wisdom Credits** (แต้มปัญญา) redeemable for essential care services, while empowering youth volunteers to preserve Thai cultural memory through their community.

วัยวัฒน์ is a **sub-brand of "Hack for Rights"** (พลังเยาวชน สร้างสรรค์ นวัตกรรมสิทธิมนุษยชน), an initiative of **Thailand's National Human Rights Commission (NHRC)**. It inherits the parent CI's sky blue and deep navy, then extends with warm gold (elder wisdom), sage green (community growth), and a soft cream that defines the elder interface.

---

## What this design system covers

Waiwat ships **two interfaces under one brand** — they share tokens and logo, but the visual weight and UX philosophy diverge by audience:

| Interface | Audience | Vibe | Surface |
|---|---|---|---|
| **Youth / Volunteer app** (`สำรวจ · AR Scan · งานอาสา`) | Youth volunteers 15–30 | Energetic, gamified, modern — like Pokémon GO meets a community map | Dark map base, teal + gold accents, bold type |
| **Elder app** (`แลกแต้ม · หน้าหลัก · ธนาคารปัญญา`) | Seniors 60+ | Warm, calm, dignified — feels like a gift, not a government form | Cream background, gold primary, ≥18px body, high contrast |

Both interfaces sit inside one design system — same logo, same fundamentals, deliberately different surfaces.

---

## Sources used

- **`uploads/Firefly_Gemini Flash.png`** — provided logo concept (rounded-square app icon, navy + gold + teal leaf with grid mesh). Cropped and stored at `assets/waiwat-logo.png`. _Background space around the icon was discarded per the brief._
- **Brand brief** — provided inline in the original request. The full content fundamentals, audience descriptions, and feature lists below are distilled from it.
- **Parent CI** — Hack for Rights / NHRC TH. Sky blue `#4FC3F7` and deep navy `#1A237E` inherited from the parent. No parent style guide was attached; further parent alignment may need NHRC source assets.

No codebase, Figma, or PRD was attached — the UI kits in this system are **first-implementations from the brief**, not recreations of existing code. They are intended as the visual + interaction foundation that an engineering team can iterate against.

---

## Index — what lives where

```
/
├── README.md                  ← you are here
├── SKILL.md                   ← agent skill manifest (use this as a Claude Code skill)
├── colors_and_type.css        ← all design tokens (CSS vars)
│
├── assets/
│   ├── waiwat-logo.png        ← primary app icon (rounded-square)
│   └── waiwat-logo-original.png  ← uncropped source
│
├── preview/                   ← Design System tab cards (one HTML per token group)
│   ├── logo.html
│   ├── colors-brand.html
│   ├── colors-gold-scale.html
│   ├── colors-youth.html
│   ├── colors-elder.html
│   ├── colors-neutrals.html
│   ├── colors-semantic.html
│   ├── type-display.html
│   ├── type-body.html
│   ├── type-elder.html
│   ├── spacing.html
│   ├── radii.html
│   ├── shadows.html
│   ├── motion.html
│   ├── buttons-youth.html
│   ├── buttons-elder.html
│   ├── tab-bars.html
│   ├── ar-spot-pin.html
│   ├── wisdom-credit.html
│   ├── job-card.html
│   ├── service-cards.html
│   └── iconography.html
│
└── ui_kits/
    ├── ios-frame.jsx          ← shared iPhone device frame (starter)
    ├── Icons.jsx              ← shared inline Lucide SVG components
    ├── youth_app/             ← Volunteer app (dark, gamified, 3 tabs)
    │   ├── README.md
    │   ├── index.html
    │   ├── YouthApp.jsx
    │   ├── MapBackground.jsx
    │   ├── MapView.jsx
    │   ├── ARScanView.jsx
    │   ├── JobsView.jsx
    │   ├── YouthTabBar.jsx
    │   └── YouthShared.jsx
    └── elder_app/             ← Elder app (cream, large type, 3 tabs)
        ├── README.md
        ├── index.html
        ├── ElderApp.jsx
        ├── HomeView.jsx
        ├── WisdomBankView.jsx
        ├── RedeemView.jsx
        ├── ElderTabBar.jsx
        └── ElderShared.jsx
```

---

## CONTENT FUNDAMENTALS

Waiwat's voice is **Thai-first**, intergenerational, and emotionally warm without being saccharine. We are a bridge between generations — copy makes both sides feel respected and useful.

### Language
- **Thai is primary.** Every shipping string is Thai. English appears only as supporting tags or for international audiences (e.g. `AR Scan` is acceptable because it's a known product term).
- **No code-switching mid-sentence.** Don't write "บันทึก story ของคุณ". Write "บันทึกเรื่องราวของคุณ".
- **Honor titles for elders.** Use คุณ / คุณยาย / คุณตา / คุณป้า / คุณลุง where appropriate. Address volunteers as เพื่อน or น้อง.

### Tone by surface

| Surface | Tone | Example |
|---|---|---|
| **Youth — สำรวจ / AR / งาน** | Energetic, action-led, mission-coded. Slightly gamified — verbs like _ค้นพบ, ปลดล็อก, ออกผจญภัย_ but never childish. | "พบ AR Spot ใหม่ 3 จุดในย่านนี้ — ออกไปฟังเรื่องของคุณยายกัน!" |
| **Elder — หน้าหลัก / ธนาคารปัญญา / แลกแต้ม** | Calm, celebratory, dignified. Short sentences. Numbers spelled large to celebrate impact. | "วันนี้มี **47 คน** ฟังเรื่องของคุณ ขอบคุณที่แบ่งปันค่ะ 🌾" |
| **System / errors** | Polite, never blaming. Always offer the next step. | Bad: "ผิดพลาด" · Good: "เชื่อมต่อไม่สำเร็จ ลองอีกครั้งได้เลยค่ะ" |

### Casing & punctuation
- **Thai has no casing.** English fragments use Title Case for proper nouns (`AR Scan`, `Wisdom Credits`) and Sentence case for everything else.
- **No ALL CAPS** in Thai. We use weight + size for emphasis.
- **Numbers are loud.** Large numbers in headlines (credit balance, view counts) should celebrate the user — set them in the display scale.
- **End-of-sentence particles** (ค่ะ / ครับ / นะ) used **only in elder interface** and warm system messages — never in dense youth UI labels.

### I vs you
- Youth interface refers to the user as **คุณ** in formal moments, **เธอ / น้อง** never. Action verbs are conjugation-free Thai, so most labels just use the verb (`บันทึก`, `แลก`).
- Elder interface always **คุณ**, often paired with honorific noun (`คุณยาย`, `คุณตา`) on greetings.
- Volunteers refer to elders as **คุณยาย / คุณตา**, not "ผู้สูงอายุ" in conversational copy. The latter is fine in stats / admin contexts.

### Emoji usage
- **Sparingly, and only with intention.** A single emoji at the end of a celebratory line in the elder app is welcome (🌾 ✨ 🙏). Don't pepper UI with emoji as icons — that's what the icon system is for.
- **Never** use emoji as the only visual cue for a state (loading, error, success). They are decorative reinforcement, not load-bearing.
- Preferred set: 🌾 (rice — heritage), ✨ (gentle celebration), 🙏 (สวัสดี), 🎙️ (record), 🗺️ (map). Avoid faces.

### Specific copy examples (canon)

| Context | Copy |
|---|---|
| Elder greeting (morning) | "อรุณสวัสดิ์ คุณยายสมศรี 🌾" |
| Credit balance label | "แต้มปัญญาของคุณ" |
| Credit balance (number) | "**1,240** แต้ม" |
| Daily impact line | "วันนี้มี 47 คนฟังเรื่องของคุณ ขอบคุณที่แบ่งปันนะคะ" |
| Youth — empty map state | "ยังไม่มี AR Spot ใกล้ตัว ลองขยับไปทางวัดดู?" |
| Youth — job card title | "ช่วยพาคุณยายไปโรงพยาบาล" |
| Youth — job card reward | "+200 แต้มปัญญา" |
| Service marketplace card | "พากลับบ้านจากโรงพยาบาล · 200 แต้ม" |
| Redeem CTA (elder) | "**แลก**" (just the verb, big) |

### What we don't say
- ❌ "ผู้สูงอายุที่ยากจน" — never frame elders as recipients of charity.
- ❌ "นวัตกรรม AI ปฏิวัติ..." — no buzzword stack. Civic tech that works.
- ❌ "Loading..." in English on either app.
- ❌ "เกษียณ" as a category — many elders work. We say "วัยวัฒน์" (wise age) instead.

---

---

## VISUAL FOUNDATIONS

### Two surfaces, one brand

Everything in Waiwat is built around one tension: **the same logo and palette have to behave radically differently on the youth surface vs the elder surface.** This is the defining design constraint.

|  | **Youth surface** | **Elder surface** |
|---|---|---|
| Base | `--night-000` (#0A0F1E) deep navy-black map | `--waiwat-cream` (#FFF8F0) warm paper |
| Primary accent | `--waiwat-teal` (#26A69A) — energy, AR signal | `--waiwat-gold` (#F5A623) — wisdom, warmth |
| Secondary | `--waiwat-gold` for AR Spots / rewards | `--hfr-navy` for headings only |
| Min body size | 15px | **20px (never below 18px)** |
| Type weight | Bold + Regular (high contrast headlines) | Regular + SemiBold (calm, no shouting) |
| Density | Information-rich, layered, animated | Generous whitespace, ONE primary action per screen |
| Corner radii | `--r-lg` / `--r-2xl` (20–36px) — pill chips, big cards | `--r-xl` / `--r-2xl` (28–36px) — softer, friendlier |
| Iconography | Filled, 2px stroke, 24px | Filled, 2.5px stroke, **32–40px** |
| Hit target | 44px min | **64px min** for primary, 56px for secondary |

### Color philosophy

- **Gold (`#F5A623`) is the brand soul.** It represents elder wisdom and ripening (the leaf in the logo is gold). Use it for: credit balances, AR Spot pins, primary buttons in the elder app, reward badges.
- **Teal (`#26A69A`) is the signal color.** The line passing through the logo's leaf is teal — it represents the live data / AR / connectivity. Use it for: AR scan reticles, active map states, youth primary buttons, real-time indicators.
- **Navy (`#1A237E`) is structural.** Outlines, type, depth. Inherited from NHRC parent CI; never used as a fill on the elder app (too cold), used freely on youth dark surfaces.
- **Sky blue (`#4FC3F7`) is a tertiary accent.** Mostly appears as link color, map water layers, info tags. Inherited from parent CI but used sparingly to keep Waiwat distinct from generic NHRC products.
- **Sage green (`#4CAF82`) is for community / growth states.** Volunteer count tags, "story preserved" success states, environment / outdoor activities.
- **Cream (`#FFF8F0`) is foundational** to the elder surface — it is *the* background, not an option. Pure white never appears on the elder app; it's too clinical.

### Type

- **Single family across both surfaces: Prompt (Thai) + Inter (English).** Both are humanist, geometric-but-warm, and exceptional at large sizes. Prompt is one of the highest-quality Thai webfonts on Google Fonts.
- **Weights in use: 400, 500, 600, 700.** No 300 (too thin for Thai diacritics at small sizes).
- **Letter-spacing:** slight negative tracking on display sizes (-0.02em on >40px). Default elsewhere.
- **Line-height** is generous on Thai — `1.55` on body to keep diacritics breathing. Headlines tighten to `1.10–1.30`.
- **Elder type rule of thumb:** if it would be 14px in a normal app, make it 20px here. If it would be 24px, make it 32px.

### Backgrounds

- **Youth — map surface.** Dark base `#0A0F1E` with subtle teal gridlines at 12% opacity. AR Spot pins emit a `--gold-glow` (radial). Map tiles use a custom dark style (similar to Mapbox Dark or Pokémon GO night palette).
- **Youth — AR camera.** Full-bleed camera feed, no chrome. A scan reticle (gold, 4 corner brackets) overlays the center. Top/bottom UI uses **protection gradients** (`linear-gradient(180deg, rgba(10,15,30,.85), transparent)`) — never solid bars over camera feed.
- **Elder — paper surface.** Solid `#FFF8F0`. Cards sit on slightly lighter `#FFFDF7` (`--waiwat-paper`) with a soft `--shadow-sm`.
- **Hero moments on elder** (balance card, redemption confirmation) use a gentle gold gradient: `linear-gradient(135deg, #FFF1D6 0%, #FFD27A 60%, #F5A623 100%)`.
- **No noise, no grain.** Both surfaces are clean — texture comes from real photography of elders and community (placeholder slots in the UI kit show where they go).

### Imagery

- **Photography is warm and real.** Indoor light, slight golden cast. Faces of elders are dignified — looking at camera or in conversation, never patronizing close-ups of hands. Community scenes show **mixed generations together** wherever possible.
- **No stock-photo "smiling senior" tropes.** No tinted-blue corporate gradients. No isolated white-background product shots.
- **Imagery is full-bleed** in heroes, **rounded-`--r-2xl` framed** in cards.
- **No b&w, no heavy filters.** A subtle warm grade is OK.

### Animation

- **Default easing:** `--ease-out-quart` `cubic-bezier(0.25, 1, 0.5, 1)` — fast settle, no bounce. Use for opacity / position / scale on UI elements.
- **Celebration easing:** `--ease-spring` `cubic-bezier(0.34, 1.56, 0.64, 1)` — used **only** on the youth side for credit-earned moments, pin-pop, AR overlay reveal. Never on elder UI.
- **Durations:** `--dur-fast` 140ms (toggle, hover), `--dur-base` 220ms (panel slide, tab swap), `--dur-slow` 360ms (AR overlay reveal, story playback start).
- **AR Spot pins pulse** with a 2s loop — opacity 0.4 → 0.8 on a radial gold glow. This is the brand's signature live-element animation.
- **Elder UI animations are minimal and slow.** Buttons gently scale to 0.97 on press, 180ms. No spring, no overshoot, no parallax — anything fast or springy reads as "twitchy" to older eyes.
- **Reduced-motion respected** via `prefers-reduced-motion: reduce` — disables pulse, parallax, and overshoot animations.

### States — hover, press, focus, disabled

- **Hover (desktop only)** — primary buttons brighten by 5% (`color-mix(in srgb, var(--brand-primary) 95%, white)`); cards lift `translateY(-2px)` + `--shadow-md`.
- **Press / active** — scale `0.97`, no color shift on elder (would startle); youth gets a teal flash ring `--shadow-glow-teal`.
- **Focus-visible** — 2px outline in `--brand-accent` (youth) or `--brand-primary` (elder) with 3px offset. Always visible — accessibility floor.
- **Disabled** — 40% opacity + `cursor: not-allowed`. Don't grey out aggressively on elder app; just dim.

### Borders & dividers

- **Hairlines are 1px solid `--ink-100`** on light surfaces, `rgba(255,255,255,0.08)` on dark.
- **Card borders are usually NOT used** — we rely on shadow for elevation. Borders appear only on **map info panels** (translucent surfaces over the night map) where a 1px `rgba(255,255,255,0.12)` border defines the edge.
- **Never** colored left-border accents on cards. That's a CRM trope; not us.

### Shadows / elevation system

| Token | Use |
|---|---|
| `--shadow-xs` | Inline pills, tag chips |
| `--shadow-sm` | Resting cards on cream surface |
| `--shadow-md` | Hover/lifted cards, modal headers |
| `--shadow-lg` | Modals, sheet overlays |
| `--shadow-gold` | Credit balance hero card (elder homescreen) |
| `--shadow-glow-teal` | Active state on youth interactive elements |
| `--shadow-glow-gold` | AR Spot pin glow, redeem button hover |
| `--shadow-night` | Floating elements over the dark map |

We use **outer shadow only** — no inset shadows except inside text-inputs (1px inset top for the "pressed-in" field look on elder).

### Transparency & blur

- **Used on youth surface for translucent map overlays:** `backdrop-filter: blur(20px) saturate(140%)` on info sheets that slide up from the bottom of the map. Surface color: `rgba(17, 23, 51, 0.72)`.
- **Never on elder surface.** Blur looks "techy" — we want paper, not glass.

### Corner radii

Soft, friendly. Pills are common.

| Token | px | Use |
|---|---|---|
| `--r-xs` | 4 | Inline tags, ticker pills |
| `--r-sm` | 8 | Inputs, small chips |
| `--r-md` | 14 | Default card on youth surface |
| `--r-lg` | 20 | Default card on elder surface, modals |
| `--r-xl` | 28 | Hero cards, bottom sheets |
| `--r-2xl` | 36 | Big imagery frames |
| `--r-pill` | 999 | Buttons, chips, AR Spot pins |

### Layout rules

- **Mobile-first.** Both apps are designed at 390×844 (iPhone 14) as canonical.
- **Tab bar** is always 3 tabs, always **fixed bottom**, always 88px tall (includes safe-area). Elder tab bar uses larger icon + label combo (icon 32px, label 14px).
- **Status bar / safe area** respected — UI starts 60px from top on mobile.
- **One primary action per screen** on elder. Youth screens may have 2 primary regions (e.g. map + card stack).
- **Sheet UI** slides up from bottom with `--r-2xl` top corners and a 4px handle bar.

### Cards

- **Youth cards:** `--r-md` (14px) corners, dark surface (`#111733`), no border, `--shadow-night`, 16px padding.
- **Elder cards:** `--r-lg` (20px) corners, paper surface (`#FFFDF7`), no border, `--shadow-sm`, 24px padding.
- **Hero cards** (credit balance, AR Spot reveal) get a gradient fill + `--shadow-gold` / `--shadow-glow-gold`.

---

## ICONOGRAPHY

Waiwat does not have a custom icon font. We use **Lucide** (`lucide.dev`) as our base icon set, loaded from CDN, because:

1. It's open-source (ISC license), comprehensive, and battle-tested.
2. The default 2px stroke matches our youth surface; we override to 2.5px on elder surface for legibility.
3. Excellent geometric base that pairs well with Prompt's character.

### Loading icons

```html
<!-- preferred: SVG via CDN -->
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>
<script>lucide.createIcons();</script>

<!-- in markup -->
<i data-lucide="map-pin"></i>
<i data-lucide="scan-line"></i>
<i data-lucide="gift"></i>
```

### Substitution flag ⚠️

Lucide is a substitution chosen by the design system — **the original brief did not specify an icon library**. If the team has a preferred set (e.g. Phosphor, Tabler, or a custom NHRC sprite), swap by updating the CDN reference and the README. Lucide was chosen for stroke consistency with Prompt and open licensing; replacing it requires re-checking the elder-mode stroke weight rule.

### Stroke rules

| Surface | stroke-width | Icon size |
|---|---|---|
| Youth — inline UI | 2 (default) | 20 / 24 |
| Youth — tab bar / FAB | 2 | 28 |
| Elder — inline UI | 2.5 | 24 / 32 |
| Elder — tab bar | 2.5 | 32 |
| Elder — hero / quick action | 2.5 | 40 |

Override with CSS:
```css
.surface-elder [data-lucide] { stroke-width: 2.5; }
```

### Canonical icon mappings

| Concept | Lucide name |
|---|---|
| Map / สำรวจ tab | `map` |
| AR Scan tab | `scan-line` |
| งานอาสา (jobs) tab | `hand-heart` |
| Pin / AR Spot | `map-pin` |
| Wisdom Credit (currency) | `sparkles` (with gold fill, not the default outline) |
| Record story | `mic` |
| Listen / play | `play-circle` |
| Redeem / gift | `gift` |
| Hospital transport | `ambulance` |
| Cleaning | `sparkles` (different context) → fallback to `home` + label |
| Haircut | `scissors` |
| Volunteer hours | `clock` |
| Stories archived | `book-open` |
| People helped | `users` |
| Settings | `settings` |
| Profile | `user-circle` |
| Notifications | `bell` |
| Back | `chevron-left` |
| Close | `x` |

For the **Wisdom Credit currency mark**, we use the gold `sparkles` icon at the start of any number, padded with a space: `✨ 1,240 แต้ม`. The brand may eventually evolve a custom glyph; until then, sparkles + gold fill is canonical.

### Custom icons / logos in `assets/`

- `assets/waiwat-logo.png` — primary rounded-square app icon (use for app stores, splash, watermarks).
- `assets/waiwat-logo-original.png` — original Firefly render with surrounding negative space.

We do **not** draw bespoke SVG icons in this design system. If a concept can't be expressed by Lucide (e.g. a stylized AR Spot pin with the brand's leaf shape), it gets built as a small JSX component in the UI kit, not as a one-off SVG file.

### Emoji as icon

- ✅ Allowed in **microcopy** as a celebratory grace note (🌾 ✨ 🙏 only).
- ❌ Never as the only signal for state, navigation, or action.

### Unicode-as-icon

- Currency / number prefixes: avoid Unicode bullets, daggers, or symbol glyphs in production. Use the actual Lucide icon.
- The Thai numerals ๐๑๒๓๔๕๖๗๘๙ are **not** used in UI numbers — we render Arabic numerals because they're more legible at small sizes and universally understood by both audiences.

---

## Caveats & open questions

- ⚠️ **No parent NHRC style guide** was attached. Sky blue and deep navy values come from the brief. If the parent CI has more specific brand assets (typography lockup, secondary logo variants), we should ingest them.
- ⚠️ **Logo source is AI-generated** (Firefly). The current asset is fine as a working app icon but should be redrawn as a **clean vector SVG** before production. Specifically: line weights are inconsistent and the teal data-line has rough edges. Treat the current PNG as the *concept*, not the final mark.
- ⚠️ **Lucide is a substitution.** If a different icon set was assumed by the brief, please flag it.
- ⚠️ **No real photography yet.** UI kits use placeholder slots for elder portraits and community scenes — production needs a photo shoot, ideally with real Waiwat participants.
- ⚠️ **No NHRC parent logo lockup.** Co-branding (e.g. "วัยวัฒน์ — a Hack for Rights initiative") is mocked in copy but not visually locked up. NHRC + Hack for Rights logos need to be supplied.

