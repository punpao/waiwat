# Youth / Volunteer App — UI Kit

The volunteer-facing side of วัยวัฒน์. **Energetic, gamified, modern.** Built around a dark map base inspired by Pokémon GO night palette, lifted to a comfortable navy (`#20305E`) for daylight readability.

## Files

| File | What it is |
|---|---|
| `index.html` | Entry — mounts inside an iOS device frame, wires up tab switching + upload modal |
| `YouthApp.jsx` | Top-level component (tab state, AR reveal state, upload sheet state) |
| `MapBackground.jsx` | SVG fake-Mapbox dark map: water, roads, parks, district labels, animated nav route |
| `MapView.jsx` | สำรวจ tab — floating AR Spot pins, **animated navigation route**, route summary chip, "+ เพิ่ม AR Spot" FAB, bottom sheet with destination card + community impact stats |
| `ARScanView.jsx` | AR Scan tab — camera viewfinder with reticle, story overlay reveal |
| `JobsView.jsx` | งานอาสา tab — scrollable list of volunteer jobs paid in Wisdom Credits |
| `UploadView.jsx` | **Upload sheet** — video upload + elder name + story title + location tag + tags + submit-to-AR-Processing flow, with success state |
| `YouthTabBar.jsx` | Fixed bottom tab bar (3 tabs) |
| `YouthShared.jsx` | `ARSpotPin`, `JobCard`, `StatTile`, `YouthTag`, `GlassPanel` |

## Interactions implemented

- Tap an AR Spot pin on the map → jumps to AR Scan tab → after a beat, story overlay reveals (faked AR experience).
- Tap the scan trigger → reveals the story overlay.
- Tap close (✕) on the story → returns to reticle.
- Tap **`+ เพิ่ม AR Spot`** FAB on the map → opens the Upload sheet.
- Fill the form → tap **`ส่งเข้าระบบ AR Processing`** → success state with celebration + "+120 แต้มปัญญา (ของคุณยาย)" — i.e. the elder gets the credit, not the volunteer.
- Tap "กลับสู่แผนที่" → closes the sheet, returns to map.
- Tab switching is real and immediate; AR reveal state resets when leaving the tab.

## Conceptual model — important

**Youth volunteers UPLOAD; elders do NOT upload themselves.** The volunteer visits an elder, records a video of them telling a story, and uploads it through the Upload sheet. The system then runs AR Processing (face / voice / ambient animation generation) and publishes it as an AR Spot. Credit (`แต้มปัญญา`) flows to the **elder**, not the volunteer — the volunteer earns separate volunteer hours via the งานอาสา tab.

## Visual notes (the brand-specific ones)

- The map background is a custom SVG — no external map tiles. It hints at Chao Phraya River, district labels (บางรัก, สาทร), parks (sage tint), and the canonical teal gridline at 6% opacity.
- AR Spot pins use the brand's `ARSpotPin` component — gold radial gradient + 2.5px navy stroke + animated `ar-pulse` keyframe (2s loop). This is the brand's signature live element.
- The bottom sheet uses brand blur recipe: `rgba(17,23,51,0.92)` + `backdrop-filter: blur(24px) saturate(160%)`, 28px top radius, 4px handle bar.
- Job card uses a subtle gradient (`#3D5198 → #2B3E78`) on the lifted navy palette — lighter than the map base so cards read clearly.
- All buttons are pills (`r-pill`). Gold for reward / heritage actions, teal for primary engagement.

## What's faked

- Map is static SVG — no pan/zoom.
- AR Scan does not access the camera; the "camera feed" is a styled gradient with silhouette shapes.
- "Story" overlay shows a portrait placeholder + a static waveform.
- No real volunteer auth, no real job submission flow — cards are display-only.

## Not implemented (intentionally)

- Onboarding / login
- Profile / account screens
- Notifications inbox (the bell icon is a placeholder)
- Filter logic on the งานอาสา filter chips

These exist as labels and entry points so the visual vocabulary is complete; the actual logic is out of scope for a UI kit.
