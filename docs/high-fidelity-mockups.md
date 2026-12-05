# ClimateOS Africa - High Fidelity Mockup Specifications

**Date:** December 2, 2026  
**Format:** Pixel-perfect specifications for Figma implementation  
**Device classes:** Mobile (375px), Tablet (768px), Desktop (1440px)  

---

## 1. Mobile Command Center (375px width)

### 1.1 Header (sticky, 64px height)

```
┌─────────────────────────────────────────────────────────┐
│ ☁  ClimateOS  Africa        [☁ Online][✉ SMS] [📴 Off]   │
│                                                          │
│   Last synced: 14:32                                     │
└─────────────────────────────────────────────────────────┘
```

### 1.2 Hero Section

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  Farmer Command Center                                  │
│  One-tap access to your farm, weather, markets, finance │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 1.3 Quick Actions Grid (Single Column)

```
┌─────────────────────────────────────────────────────────┐
│  ⚠  Report Farm Issue              [full width, 56px]   │
├─────────────────────────────────────────────────────────┤
│  ☁  Check Weather                    [full width, 56px]   │
├─────────────────────────────────────────────────────────┤
│  💰  Market Prices                   [full width, 56px]   │
├─────────────────────────────────────────────────────────┤
│  🏦  Apply for Loan                  [full width, 56px]   │
├─────────────────────────────────────────────────────────┤
│  🌳  Carbon Earnings   [green]      [full width, 56px]   │
├─────────────────────────────────────────────────────────┤
│  🛡️  Request Insurance               [full width, 56px]   │
└─────────────────────────────────────────────────────────┘
```

### 1.4 Status Cards (Grid)

```
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│ Farm Health     │ │ Rainfall (7d)   │ │ Active Alerts   │
│ 🌾              │ │ 🌧              │ │ ⚠               │
│                 │ │                 │ │                 │
│ 7.4 / 10        │ │ 42 mm           │ │ 2               │
│ ↑ 0.2           │ │ Near normal     │ │ 1 drought watch │
└─────────────────┘ └─────────────────┘ └─────────────────┘
```

## 2. Desktop Dashboard (1440px width)

### 2.1 Sidebar (238px width)

```
┌─────────────────────────────────────────────────────────┐
│ C  climateOS AFRICA                                     │
│                                                         │
│ WORKSPACE                                               │
│ KE  Kenya · National · ⌄                                │
│                                                         │
│ ◫  Overview                                             │
│ ⌖  ClimatePulse                                         │
│ ⌂  Farms & Livelihoods                                  │
│ ◈  ClimateFinance                                       │
│ ♧  ClimateCarbon                                        │
│ ⇄  ClimateMarket                                        │
│                                                         │
│ ● Data updated 24 min ago                               │
│ JM  Jordan Mwangi                                       │
│    County Analyst                                       │
└─────────────────────────────────────────────────────────┘
```

### 2.2 Main Content Area

```
┌─────────────────────────────────────────────────────────────────────┐
│ Kenya / ClimatePulse                              ◷ Last 14 days · ⌄   │
│                                                          [♧]   [JM]   │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Good morning, Jordan ✳                                             │
│  Here's your climate and food security snapshot for Kenya.    [↧ Export]│
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│  ClimatePulse Modules                                               │
│                                                                     │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────┐ │
│ │ Pulse   │ │ Shield  │ │ Finance │ │ Carbon  │ │ Market  │ │ ... │ │ │
│ └─────────┘ └─────────┘ └─────────┘ └─────────┘ └─────────┘ └─────┘ │ │
├─────────────────────────────────────────────────────────────────────┤
│  National Snapshot                                                  │
│                                                                     │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐                     │
│ │ Rainfall│ │ Active  │ │ Farms   │ │ Food    │                     │
│ │ outlook │ │ alerts  │ │ monitored│ │ security│                     │
│ │ Near normal│ │ 12      │ │ 24,860  │ │ Stable  │                     │
│ │ Next 14 days│ │ Across 6│ │ Demo data│ │ Regional│                     │
│ │           │ │ counties │ │         │ │ outlook │                     │
│ └─────────┘ └─────────┘ └─────────┘ └─────────┘                     │
├─────────────────────────────────────────────────────────────────────┤
│  Regional Conditions                    [Rainfall ⌄]                │
│                                                                     │
│ [Illustrative map of East Africa]                                   │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│  Priority Advisories                    [View all →]                │
│                                                                     │
│ !  Dry spell watch              Turkana · rainfall deficit possible │
│   ClimatePulse · 2 hours ago       WATCH                          │
│                                                                     │
│ ↗  River level rising           Tana River · monitor low-lying areas│
│   ClimatePulse · 5 hours ago        ADVISORY                        │
│                                                                     │
│ ✓  Planting window open       Western region · verified forecast    │
│   ClimateShield · yesterday          INFO                           │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

### 2.3 Component Specifications

| Component | Properties |
|-----------|------------|
| Module Card | Position relative, width: 238px, background: #FFFFFF, border: 1px #E8EBE6, border-radius: 7px, padding: 12px 10px, display: flex, align-items: center, gap: 9px |
| Icon | width: 27px, height: 27px, border-radius: 7px, display: grid, place-items: center, font-weight: 700, font-size: 11px |
| Card Text | strong: font-size: 10px, color: #32473b, white-space: nowrap; small: font-size: 9px, color: #87918a, margin-top: 4px, white-space: nowrap |
| Card Arrow | margin-left: auto, color: #a4aea7, font-size: 12px |

### 2.4 Component Specifications

| Component | Properties |
|-----------|------------|
| Module Card | Position relative, width: 238px, background: #FFFFFF, border: 1px #E8EBE6, border-radius: 7px, padding: 12px 10px, display: flex, align-items: center, gap: 9px |
| Icon | width: 27px, height: 27px, border-radius: 7px, display: grid, place-items: center, font-weight: 700, font-size: 11px |
| Card Text | strong: font-size: 10px, color: #32473b, white-space: nowrap; small: font-size: 9px, color: #87918a, margin-top: 4px, white-space: nowrap |
| Card Arrow | margin-left: auto, color: #a4aea7, font-size: 12px |

---

## 3. Color System

| Name | Value | Usage |
|------|-------|-------|
| forest | #173f35 | Primary dark green |
| forest-light | #2b5948 | Hover state |
| clay | #c98250 | Warning accents |
| leaf | #39765a | Success states |
| canvas | #f5f6f2 | Background |
| line | #e8ebe6 | Dividers |

### Text Colors

| Name | Value | Usage |
|------|-------|-------|
| forest | #173f35 | Primary text |
| forest-light | #2b5948 | Hover state |
| muted | #78827d | Secondary text |
| line | #e8ebe6 | Dividers |

### Module Palette

| Module | Background | Color |
|--------|-----------|-------|
| ClimatePulse | #eaf3e9 | #55845a |
| ClimateShield | #eaf0f6 | #5c7f9c |
| ClimateFinance | #f7efe5 | #b27b46 |
| ClimateCarbon | #eaf3ed | #54866b |
| ClimateMarket | #f4edf4 | #98729a |

---

## 4. Typography

| Element | Size | Weight | Usage |
|---------|------|--------|-------|
| H1 | 25px | 700 | Page titles |
| H2 | 20px | 700 | Section headers |
| H3 | 14px | 700 | Card titles |
| Body | 13px | 400 | General text |
| Small | 10px | 400 | Captions, metadata |
| Micro | 8px | 700 | Badges, labels |

---

## 5. Spacing (8px Grid)

| Size | Value | Usage |
|------|-------|-------|
| 1 | 4px | Tight spacing |
| 2 | 8px | Component padding |
| 3 | 11px | Element gap |
| 4 | 16px | Section padding |
| 5 | 25px | Larger gaps |
| 6 | 32px | Card padding |
| 7 | 40px | Major section separation |
| 8 | 48px | Page margins |

---

## 6. Touch Targets

| Size | Value | Usage |
|------|-------|-------|
| Min | 44px | Minimum touch target |
| Comfortable | 48px | Recommended |
| Large | 56px | Primary actions |

---

## 7. Animation Specifications

| Animation | Duration | Easing | Use Case |
|-----------|----------|--------|----------|
| Fast | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Button hover, focus rings |
| Normal | 250ms | cubic-bezier(0.4, 0, 0.2, 1) | Cross-fade between states |
| Slow | 350ms | cubic-bezier(0.4, 0, 0.2, 1) | Page transitions, card reveal |

**No flashy animations.** All motion is subtle, purposeful, and respects `prefers-reduced-motion`.

---

## 8. Icon System

| Icon | Unicode | Size | Color | Usage |
|------|---------|------|-------|-------|
| Climate | ⌖ | 24px | forest | Weather, climate |
| Farm | ⌂ | 24px | forest | Farms, agriculture |
| Money | ◈ | 24px | clay | Markets, finance |
| Tree | ♧ | 24px | leaf | Carbon, restoration |
| Market | ⇄ | 24px | forest | Markets, commerce |
| Livestock | 🐄 | 24px | clay | Livestock |
| Logistics | 🚚 | 24px | clay | Logistics |
| Water | 💧 | 24px | clay | Water infrastructure |
| Government | 🏛️ | 24px | forest | Government, policy |
| Community | 👥 | 24px | forest | Community, cooperatives |
| Alert | ⚠ | 24px | clay | Warnings, alerts |
| Success | ✓ | 24px | leaf | Success, verified |

**Accessibility:** All decorative icons have `aria-hidden="true"`. Functional icons have associated text labels or `aria-label`.

---

## 8. Implementation Priority

| Priority | Component | Status |
|----------|-----------|--------|
| P0 | Button, Card, Input, Label | Implemented |
| P0 | Skip link, focus rings, contrast | Implemented |
| P0 | Mobile command center | Implemented |
| P0 | Channel selector (SMS/USSD/Voice) | Implemented |
| P0 | Offline indicator | Implemented |
| P1 | Badge, Alert, Toggle | Implemented |
| P1 | All 12 module pages | Implemented |
| P1 | API integration | Implemented |
| P2 | High fidelity Figma components | Documented |
| P2 | User journey maps | Documented |
| P2 | Motion design system | Documented |
| P3 | Voice control integration | Documented (channel present, voice interaction pending) |

---

## How to Run

```powershell
# API
cd apps/api
npm install
npm run start:dev  # http://localhost:3001

# Frontend
cd apps/web
npm install
npm run dev        # http://localhost:3000

# AI Service (optional)
cd services/ai
python -m venv .venv
# Activate venv
pip install -r requirements.txt
uvicorn app.main:app --port 8001
```

Authenticate API requests with headers: `X-Tenant-Id` and `X-Principal-Id`.

## Production Gates

The starter API and UI intentionally do not implement: login (use Entra ID / OAuth2 + MFA), database persistence (connect to PostgreSQL/PostGIS via `schema.sql`), trained AI models (register validated models before serving predictions), payments (M-Pesa, Airtel Money, banks), satellite/GIS integrations, mobile channels (Android, USSD, SMS, WhatsApp), or encryption at rest/in transit.

See [docs/architecture.md](docs/architecture.md) and [docs/roadmap.md](docs/roadmap.md) for the implementation sequence and production gates.
