# Elder / Wisdom-Provider App — UI Kit

The senior-facing side of วัยวัฒน์. **Warm, calm, dignified.** ≥18px body text, 64px primary hit targets, single primary action per screen. Feels like a gift, not a government form.

## Files

| File | What it is |
|---|---|
| `index.html` | Entry — mounts inside an iOS device frame |
| `ElderApp.jsx` | Top-level (tab state) |
| `HomeView.jsx` | หน้าหลัก — warm greeting, credit balance hero, "47 คนฟัง" line, 2 quick actions |
| `WisdomBankView.jsx` | ธนาคารปัญญา — impact summary + grouped timeline of contributions |
| `RedeemView.jsx` | แลกแต้ม — single-column service marketplace with big imagery + big แลก buttons |
| `ElderTabBar.jsx` | Fixed bottom tab bar (3 tabs) — large icons (32px, 2.5 stroke) + large labels |
| `ElderShared.jsx` | `ElderCard`, `EBigButton`, `CreditHero`, `ServiceCard`, `TimelineRow` |

## Interactions implemented

- Tab switching between แลกแต้ม / หน้าหลัก / ธนาคารปัญญา.
- Home → "ดูกิจกรรมของฉัน" jumps to ธนาคารปัญญา tab.
- Tab bar uses spring-free easing (`220ms ease-out-quart`) — no overshoot.

## Visual notes

- Background is always `#FFF8F0` cream — never pure white.
- Cards sit on `#FFFDF7` paper with `--shadow-sm`. Corners are `r-lg / r-xl` (20–28px), soft and friendly.
- The Credit Balance hero uses the brand's signature gold gradient (`#FFF1D6 → #FFD27A → #F5A623`) with `--shadow-gold`. The number is set in `--t-elder-hero` (56px / 1.10) with -0.03em tracking and the unit (`แต้ม`) at 22px.
- The "47 คนฟังเรื่องของคุณ" card is the canonical "dopamine loop" pattern — sage green icon halo + bumped numeral.
- All buttons are 64px tall minimum, fully pilled.
- Tab bar uses gradient highlight (`#FFF1D6 → #FFD27A`) on the active tab instead of a pill outline — softer than the youth surface treatment.
- ServiceCard images are placeholder gradient blocks with big Lucide icons (ambulance / home / scissors). **Production should swap these for real photography.**

## What's faked

- No real "นัดอาสามาฟังเรื่อง" booking flow yet (the button is a stub).
- No redemption confirmation flow — `แลก` is display-only.
- No localization toggling — everything is Thai.

## Not implemented (intentionally)

- Onboarding for new elders (requires a separate accessibility-tuned flow)
- Family member linking
- Settings / accessibility preferences (font size, contrast)

These are out of scope for the visual kit but should be designed with the same rules — never below 18px body, never below 56px hit target.
