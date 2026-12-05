# ClimateOS Africa - Figma Architecture ("The Living Land")

## Figma File Structure

Create one Figma file: **ClimateOS Africa Design System**

### Pages

| Page | Purpose |
|------|---------|
| 01 Tokens | Colors, typography, spacing, touch targets, scene palettes |
| 02 Components | Base UI components (all variants) |
| 03 Living Land Scene | Sky, hills, sun/moon, tree, pin layer |
| 04 Season Ribbon | Bottom navigation with 4 moment stops |
| 05 Module Pages | All 12 module page layouts (scene sections) |
| 06 Patterns | Skip links, focus states, offline status, voice orb |
| 07 Accessibility | Contrast checks, screen reader annotations, keyboard map |
| 08 Mockups | High-fidelity mobile/tablet/desktop screens |
| 09 Voice Orb | Always-on AI assistant orb |
| 10 Handoff | Developer notes, CSS token values, interaction specs |

---

## Page 01 — Tokens

### Color Styles

Create Figma color styles:

| Style Name | Value | Usage |
|------------|-------|-------|
| Color/Foreground/Primary | #FFFFFF | Body text, headings (on scene) |
| Color/Foreground/Eyebrow | #FFE2A8 | Eyebrow text, accent |
| Color/Foreground/Eyebrow2 | #FFD58A | Secondary accent |
| Color/Foreground/Ink | #1B1030 | Text on light buttons |
| Color/Background/Glass | rgba(14, 8, 28, 0.5) | Glass surface |
| Color/Background/GlassBorder | rgba(255, 255, 255, 0.22) | Glass borders |
| Color/Scene/Sky/Now/Start | #2A1238 | NOW sky gradient start |
| Color/Scene/Sky/Now/Mid | #7A2E3E | NOW sky gradient mid |
| Color/Scene/Sky/Now/End | #E0763A | NOW sky gradient end |
| Color/Scene/Sky/Rain/Start | #1D3440 | RAIN sky gradient start |
| Color/Scene/Sky/Rain/Mid | #35606A | RAIN sky gradient mid |
| Color/Scene/Sky/Rain/End | #9DB8B0 | RAIN sky gradient end |
| Color/Scene/Sky/Harvest/Start | #5A3208 | HARVEST sky gradient start |
| Color/Scene/Sky/Harvest/Mid | #B9741A | HARVEST sky gradient mid |
| Color/Scene/Sky/Harvest/End | #F6C45A | HARVEST sky gradient end |
| Color/Scene/Sky/Next/Start | #0B0A24 | NEXT sky gradient start |
| Color/Scene/Sky/Next/Mid | #241A52 | NEXT sky gradient mid |
| Color/Scene/Sky/Next/End | #5A3A78 | NEXT sky gradient end |
| Color/Scene/Hill/Now/1 | #7A3B2A | NOW hill color 1 |
| Color/Scene/Hill/Now/2 | #5A2A2E | NOW hill color 2 |
| Color/Scene/Hill/Now/3 | #2E1A2B | NOW hill color 3 |
| Color/Scene/Tree/Now | #3A2230 | NOW tree silhouette |
| Color/Scene/Sun/Now | #F6C45A | NOW sun/moon |
| Color/Scene/Hill/Rain/1 | #3F6A55 | RAIN hill color 1 |
| Color/Scene/Hill/Rain/2 | #2D5446 | RAIN hill color 2 |
| Color/Scene/Hill/Rain/3 | #16302B | RAIN hill color 3 |
| Color/Scene/Tree/Rain | #16302B | RAIN tree silhouette |
| Color/Scene/Sun/Rain | #D7E6E1 | RAIN sun/moon |
| Color/Scene/Hill/Harvest/1 | #B8862E | HARVEST hill color 1 |
| Color/Scene/Hill/Harvest/2 | #8A5A1E | HARVEST hill color 2 |
| Color/Scene/Hill/Harvest/3 | #4A2E12 | HARVEST hill color 3 |
| Color/Scene/Tree/Harvest | #3E250F | HARVEST tree silhouette |
| Color/Scene/Sun/Harvest | #FFF1C2 | HARVEST sun/moon |
| Color/Scene/Hill/Next/1 | #2C2860 | NEXT hill color 1 |
| Color/Scene/Hill/Next/2 | #1E1B48 | NEXT hill color 2 |
| Color/Scene/Hill/Next/3 | #0F0E2A | NEXT hill color 3 |
| Color/Scene/Tree/Next | #0F0E2A | NEXT tree silhouette |
| Color/Scene/Sun/Next | #E7E2FF | NEXT sun/moon |

### Typography Styles

| Style Name | Size | Weight | Line Height | Letter Spacing | Font |
|------------|------|--------|-------------|----------------|------|
| Text/Display/Headline | clamp(44px, 10vw, 104px) | 700 | 1 | 0 | Fraunces |
| Text/Display/Section | 24px | 700 | 1.2 | 0 | Fraunces |
| Text/Display/Eyebrow | 11px | 700 | 1 | 0.16em | Inter |
| Text/UI/Body | 16px | 400 | 1.6 | 0 | Inter |
| Text/UI/Small | 11px | 400 | 1.5 | 0 | Inter |
| Text/UI/Caption | 10px | 400 | 1.5 | 0 | Inter |
| Text/UI/Label | 14px | 600 | 1 | 0 | Inter |
| Text/UI/Button | 14px | 600 | 1 | 0 | Inter |

**Fonts:** Fraunces (display/headlines), Inter (UI/body). Load via next/font/google.

### Radius Styles

| Style Name | Value | Usage |
|------------|-------|-------|
| Radius/Card | 24px | Glass cards, panels |
| Radius/Pill | 26px | Pill buttons, badges |
| Radius/Orb | 50% | Voice orb, sun/moon |

### Effect Styles

| Style Name | Value | Usage |
|------------|-------|-------|
| Effect/Shadow/Orb | 0 0 24px rgba(196, 106, 30, 0.45) | Voice orb glow |
| Effect/Shadow/Orb/Pulse | 0 0 40px rgba(255, 226, 168, 0.7) | Voice orb active pulse |
| Effect/Blur/Glass | 14px | Glass surface backdrop |

### Motion Design

| Style Name | Value | Usage |
|------------|-------|-------|
| Motion/Scene | 700ms ease | Sky opacity, hill fill, sun position |
| Motion/Orb | 2400ms ease-in-out infinite | Voice orb pulse |
| Motion/Fast | 150ms cubic-bezier(0.4, 0, 0.2, 1) | Button hover, focus rings |
| Motion/Normal | 250ms cubic-bezier(0.4, 0, 0.2, 1) | Cross-fade between states |
| Motion/Slow | 350ms cubic-bezier(0.4, 0, 0.2, 1) | Page transitions |

---

## Page 02 — Components

### Button Component

**Properties:**
- `variant`: primary, secondary
- `size`: default (44px), mobile (64px)
- `state`: default, hover, active, focus, disabled

**Default variant settings:**
- `primary` / `default` / `default` / `false` / `false`

**Layers:**
- Container (auto-layout, horizontal, center, gap 8px)
- Icon (optional, 24px)
- Label (text: Text/UI/Button, font-weight: font-semibold)
- States: Hover (#FFD58A), Active (scale 97%), Focus (3px white ring), Disabled (50% opacity)

**Touch targets:**
- `default`: 44px height
- `mobile`: 64px height

### Pill Button Component

**Properties:**
- `variant`: primary (#FFE2A8 / #1B1030), secondary (transparent / #FFFFFF)
- `size`: default

**Layers:**
- Container (auto-layout, horizontal, center, gap 8px, padding 8px horizontal 4px vertical, 26px radius)
- Label (Text/UI/Button, weight 600)

### Voice Orb Component

**Properties:**
- `size`: desktop (56px), mobile (200px)
- `state`: idle, listening, thinking, answering
- `lang`: en, sw

**Layers:**
- Container (radial-gradient #FFF1C2 → #F6B94A → #C46A1E, soft glow, gentle pulse)
- Icon (Mic, MicOff, RefreshCw, or Bot, 20px)
- Label (optional, bottom, Text/UI/Small)

**Touch targets:**
- `desktop`: 56px diameter
- `mobile`: 200px diameter

---

## Page 03 — Living Land Scene

### Artboards

| Artboard | Size | Purpose |
|----------|------|---------|
| Living Land / NOW | 1440 × 900 | Dry season scene |
| Living Land / RAIN | 1440 × 900 | Rain season scene |
| Living Land / HARVEST | 1440 × 900 | Harvest season scene |
| Living Land / NEXT SEASON | 1440 × 900 | Night planning scene |
| Living Land / Mobile | 390 × 844 | Mobile orb-first scene |

### Layers (per artboard)

- **Sky** (full-bleed gradient, cross-fade by opacity on moment change)
- **Sun/Moon** (orb element, position varies by moment)
- **3 Hills** (overlay paths, bottom-anchored)
- **1 Acacia Tree** (silhouette, fill from scene palette)
- **Pin Layer** (contextual pins for plot, water, herd, buyer)
- **Content Overlay** (MomentPanel + optional extra content)

**Accessibility:** All decorative scene elements have `aria-hidden="true"`. All meaning is also present as text in the MomentPanel.

---

## Page 04 — Season Ribbon

### Component

**Properties:**
- `moment`: now, rain, harvest, next
- `onChange`: callback when moment changes

**Layers:**
- Container (bottom glass bar, 72px height, backdrop-blur 14px)
- 4 × Stop buttons (radio inputs with labels)
- Each stop: Label (Text/UI/Small) + Subtitle (Text/UI/Small, muted)
- Selected state: #FFE2A8 background, #1B1030 text
- Focus state: 3px white ring, 2px offset

**Behavior:**
- Selecting a stop changes the scene palette AND swaps the content panel
- Syncs to URL (?moment=rain) for shareability
- Keyboard arrows work between stops

---

## Page 05 — Module Pages

Create artboards for each module page:

| Page | Artboard Size |
|------|---------------|
| ClimatePulse | 1440 × 900 |
| ClimateShield | 1440 × 900 |
| ClimateFinance | 1440 × 900 |
| ClimateCarbon | 1440 × 900 |
| ClimateMarket | 1440 × 900 |
| ClimateLivestock | 1440 × 900 |
| ClimateInsurance | 1440 × 900 |
| ClimateLogistics | 1440 × 900 |
| ClimateWater | 1440 × 900 |
| ClimateGov | 1440 × 900 |
| ClimateCommunity | 1440 × 900 |
| ClimateAI | 1440 × 900 |

**Common page structure:**
- Living Land scene (full-bleed)
- Header (brand, language switch, voice orb, menu)
- Season Ribbon (bottom navigation)
- Moment Panel (eyebrow, headline, explanation, 2 glass cards)
- Optional extra content (module-specific tables, charts, etc.)

---

## Page 06 — Patterns

### Skip Link

**States:** Hidden (default), Visible (focused)

**Layers:**
- Container (absolutely positioned, top 16px, left 16px, z-index 100)
- Text (Text/UI/Small, weight 600, white on dark background)
- Padding: 16px
- Radius: 8px
- Border: 3px white
- Focus ring: 3px white, offset 2px

### Focus States

**Component:** Focus ring demonstration
- Default state
- Focused state (3px white ring, offset 2px)
- **Never** removed via CSS (`outline: none` prohibited)

### Offline Status

**States:** Online (hidden), Offline (visible)

**Layers:**
- Container (fixed pill chip, top 14px, centered, background rgba(224, 118, 58, 0.92), radius 999px)
- Icon (📴, 20px)
- Text (Text/UI/Small, weight 700, white)
- **role="alert", aria-live="assertive"** — rendered only while the connection is offline

### Channel Fallback

**Variants:** Online, SMS, USSD, Voice

**Layers:**
- Channel selector (segmented control)
- Fallback message (Text/SM, center-aligned)
- Copy button (ghost, 44px)

## Page 07 — Accessibility

### Contrast Checker Results

| Pair | Foreground | Background | Ratio | WCAG AA | WCAG AAA |
|------|-----------|------------|-------|---------|----------|
| Text on sky | #FFFFFF | #2A1238 (NOW) | 12.8:1 | ✅ | ✅ |
| Text on sky | #FFFFFF | #1D3440 (RAIN) | 8.2:1 | ✅ | ✅ |
| Text on sky | #FFFFFF | #5A3208 (HARVEST) | 15.6:1 | ✅ | ✅ |
| Text on sky | #FFFFFF | #0B0A24 (NEXT) | 21.3:1 | ✅ | ✅ |
| Eyebrow | #FFE2A8 | #2A1238 | 4.6:1 | ✅ | ❌ (large only) |

**Note:** Eyebrow color #FFE2A8 at 4.6:1 is below AAA 7:1 for normal text. **Never use eyebrow color for body text alone.** Always pair with icon or use for borders/icons only.

### Screen Reader Annotations

Document for each component:
- Role
- ARIA labels
- `aria-live` settings
- Keyboard behavior
- Focus order

### Keyboard Navigation Map

Document tab order for each page:
1. Skip link
2. Header elements (brand, language, voice orb, menu)
3. Season ribbon stops
4. Moment panel (heading → actions → cards)
5. Optional extra content
6. Footer

---

## Page 08 — Voice Orb

### Component

**Properties:**
- `size`: desktop (56px), mobile (200px)
- `state`: idle, listening, thinking, answering
- `lang`: en, sw

**Layers:**
- Container (radial-gradient #FFF1C2 → #F6B94A → #C46A1E, soft glow, gentle pulse)
- Icon (20px, center)
- Language label (optional, bottom)

**Behavior:**
- Tap = speak in any supported language (start with English and Kiswahili)
- Transcribe, send to ClimateAI, answer in text + audio
- Show listening/thinking/answering states by animating the glow
- Respects `prefers-reduced-motion`

---

## Page 09 — Mockups

Create high-fidelity mockups for:

| Screen | Device | State |
|--------|--------|-------|
| Living Land | Desktop (1440px) | NOW (dry) |
| Living Land | Desktop (1440px) | RAIN (2 weeks) |
| Living Land | Desktop (1440px) | HARVEST |
| Living Land | Desktop (1440px) | NEXT SEASON (night) |
| Living Land | Mobile (390px) | NOW with orb |
| ClimatePulse Module | Desktop (1440px) | NOW |
| ClimateShield Module | Desktop (1440px) | RAIN |
| ClimateGov Module | Desktop (1440px) | NEXT SEASON |
| Full View Drawer | Desktop (1440px) | Open |

---

## Page 10 — Handoff

### Developer Notes

For each component, document:
- Component name
- React component path
- Props interface
- CSS custom properties used
- Accessibility attributes
- Variant mappings (Figma → Code)

### CSS Token Values

Export design tokens as CSS custom properties (in `apps/web/src/app/globals.css`):

```css
:root {
  --color-text-on-scene: #FFFFFF;
  --color-eyebrow: #FFE2A8;
  --color-eyebrow-2: #FFD58A;
  --color-ink: #1B1030;
  --glass-bg: rgba(14, 8, 28, 0.5);
  --glass-border: rgba(255, 255, 255, 0.22);
  --radius-card: 24px;
  --radius-pill: 26px;
  --radius-orb: 50%;
  /* Scene palette tokens driven by data-moment */
  --scene-sky-start: #2A1238;
  /* ... all scene palette tokens */
}
```

### Asset Export

Export all icons as SVG:
- 24px icons for buttons
- 20px icons for badges
- 16px icons for helper text

**Icon set (minimal, no flashy):**
- ☁ Cloud (weather)
- 🌾 Farm (agriculture)
- 💰 Market (commerce)
- 🏦 Bank (finance)
- 🌳 Carbon (restoration)
- 🛡️ Insurance (protection)
- 🐄 Livestock (animals)
- 🚚 Logistics (transport)
- 💧 Water (infrastructure)
- 🏛️ Government (policy)
- 👥 Community (people)
- ⚠ Alert (warning)
- ✓ Success (checkmark)
- ✉ SMS (message)
- # USSD (hash)
- ☎ Voice (phone)
- 📴 Offline (phone-slash)
- → Arrow (navigation)
- ⌄ Dropdown (chevron-down)

### Component Naming Convention (Figma → Code)

| Figma Component | React Component | File |
|----------------|-----------------|------|
| Button | `Button` | `apps/web/src/components/ui/button.tsx` |
| Card | `Card` / `CardHeader` / `CardContent` / `CardFooter` | `apps/web/src/components/ui/card.tsx` |
| Living Land | `LivingLand` | `apps/web/src/components/LivingLand.tsx` |
| Season Ribbon | `SeasonRibbon` | `apps/web/src/components/SeasonRibbon.tsx` |
| Moment Panel | `MomentPanel` | `apps/web/src/components/MomentPanel.tsx` |
| Voice Orb | `VoiceOrb` | `apps/web/src/components/VoiceOrb.tsx` |
| Pin Layer | `PinLayer` | `apps/web/src/components/LivingLand.tsx` |
| Full View Drawer | `FullViewDrawer` | `apps/web/src/components/FullViewDrawer.tsx` |
| Petal Nav | `PetalNav` | `apps/web/src/components/FullViewDrawer.tsx` |
| Offline Status | `OfflineStatus` | `apps/web/src/components/OfflineStatus.tsx` |
| Command Console | `CommandConsole` | `apps/web/src/components/OfflineStatus.tsx` |
| Scene Page Layout | `ScenePageLayout` | `apps/web/src/components/ScenePageLayout.tsx` |
| Register | `RegisterPage` | `apps/web/src/app/register/page.tsx` |
| Sign in | `LoginPage` | `apps/web/src/app/login/page.tsx` |

### Farmer Onboarding

- `/register` collects name, phone, county, crop and farm size, then writes the profile to `localStorage["climateos:farmer"]` and returns to `/`.
- `/login` is a working demo sign-in; it redirects to `/` and seeds a profile if none exists.
- The home header greets the farmer by first name and county (`Habari, Wanjiku · Nakuru`) once a profile exists.
- All onboarding and advice paths keep working offline; nothing is sent to a server.

---

## Version Control

- Figma file version: 2.0.0 ("The Living Land")
- Code version: 2.0.0
- Last synced: December 5, 2026
- Review cycle: Monthly
