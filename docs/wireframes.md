# ClimateOS Africa - Wireframe Specifications

## Mobile Command Center (375px width)

### Header (sticky, 64px height)

```
┌─────────────────────────────────────────────────────────┐
│ ☁  ClimateOS  Africa        [☁ Online][✉ SMS] [📴 Off]   │
│                                                          │
│   Last synced: 14:32                                     │
└─────────────────────────────────────────────────────────┘
```

### Hero Section

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  Farmer Command Center                                  │
│  One-tap access to your farm, weather, markets, finance │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Quick Actions Grid (Single Column)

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

### Status Cards

```
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│ Farm Health     │ │ Rainfall (7d)   │ │ Active Alerts   │
│ 🌾              │ │ 🌧              │ │ ⚠               │
│                 │ │                 │ │                 │
│ 7.4 / 10        │ │ 42 mm           │ │ 2               │
│ ↑ 0.2           │ │ Near normal     │ │ 1 drought watch │
└─────────────────┘ └─────────────────┘ └─────────────────┘
```

## Desktop Dashboard (1440px width)

### Sidebar (238px width)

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

### Main Content Area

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

## Component Specifications

### Module Card
- Background: #FFFFFF
- Border: 1px #E8EBE6
- Border-radius: 8px
- Padding: 12px 10px
- Display: flex, align-items-center, gap: 9px
- Icon: 27x27px, rounded 7px, centered text

### KPI Card
- Background: #FFFFFF
- Border: 1px #B9C2BE
- Border-radius: 8px
- Padding: 16px
- Shadow: 0 1px 3px rgba(0,0,0,0.1)

### Alert Card
- Padding: 16px
- Border-radius: 8px
- Border: 1px
- Severity colors:
  - info: blue
  - watch: amber
  - warning: orange
  - emergency: red

### Mobile Responsive Breakpoints
- Mobile: < 1050px (sidebar 205px, 3 module columns)
- Tablet: < 760px (sidebar 58px, icons only, 2 module columns)
- Desktop: ≥ 1050px (full sidebar, 5 module columns)
