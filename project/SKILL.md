---
name: waiwat-design
description: Use this skill to generate well-branded interfaces and assets for วัยวัฒน์ (Waiwat) — a civic-tech platform that transforms elderly wisdom into living AR heritage. Use for production or throwaway prototypes / mocks / decks. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for the Youth/Volunteer surface (dark map, gamified) and the Elder surface (cream, large type, dignified).
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files. The README covers the two interfaces (Youth and Elder), content fundamentals, visual foundations, iconography, and a manifest of what lives where.

Key files you should look at before designing:

- `README.md` — full brand + system documentation
- `colors_and_type.css` — all design tokens (CSS vars). Import this into any HTML artifact you create.
- `assets/waiwat-logo.png` — primary app icon
- `ui_kits/youth_app/` — Volunteer/youth app components (JSX, dark map surface)
- `ui_kits/elder_app/` — Elder app components (JSX, cream surface)
- `preview/*.html` — small reference cards for individual design tokens

## Two surfaces

This is the defining constraint: **the same brand has to behave radically differently on the two surfaces.**

- **Youth surface** — dark `#20305E` lifted navy, teal + gold accents, 15px body, energetic, gamified, animated.
- **Elder surface** — warm `#FFF8F0` cream, gold primary, **min 18px body, 64px hit targets**, single primary action per screen, no springs/bounces.

If a user asks you to design "a Waiwat screen" without specifying, **ask which surface.** The answer changes almost everything.

## When invoked

If creating visual artifacts (slides, mocks, throwaway prototypes, decks):
- Copy whatever assets you need from `assets/` and `ui_kits/` into your output
- Import `colors_and_type.css` (relatively, or inline the tokens you need)
- Write static HTML files — the user wants to see them

If working on production code:
- The UI kits are visual-first JSX. Treat them as the spec for component behavior + the canonical visual reference. Re-implement in the production stack (React Native / Flutter / etc.) using these tokens.
- Read this skill's `README.md` for content rules (Thai voice, honorific tone, no code-switching).

If the user invokes this skill without any other guidance, ask them:
1. **Which surface?** Youth (volunteer / dark) or Elder (wisdom-provider / cream)?
2. **What are they building?** A specific screen, a flow, a marketing surface, a deck?
3. **What's the deliverable?** HTML artifact for review, slides, a downloadable PDF, etc.

Then act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Hard rules — never break

- **No emoji as icons.** Use Lucide SVG via CDN or the icon components in `ui_kits/Icons.jsx`. Emoji are allowed only as celebratory grace notes (🌾 ✨ 🙏) at the end of warm copy.
- **Never below 18px body** on elder surface. **Never below 56px hit target** on elder surface.
- **No pure white backgrounds on elder surface** — use `#FFF8F0` cream.
- **No code-switching** mid-sentence between Thai and English in copy.
- **Numbers always large** in celebratory moments (credit balance, view counts).
- **Lucide icons** are canonical — see README ICONOGRAPHY section for the mapping table.
- **No bluish-purple gradients, no emoji cards, no colored-left-border cards.** These read as AI slop; we're better than that.
