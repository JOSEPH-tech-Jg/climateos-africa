# ClimateOS Africa - Motion Design System

## Principles

1. **Motion is optional.** All animations respect `prefers-reduced-motion`.
2. **Motion is fast.** Maximum 350ms for any transition.
3. **Motion is meaningful.** Every animation communicates state change, not decoration.
4. **No flashy effects.** No gradients, no bouncing, no parallax, no auto-playing carousels, no flashing (>3Hz).

## Timing & Easing

| Name | Duration | Easing | Use Case |
|------|----------|--------|----------|
| Fast | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Button hover, focus rings, tooltip appearance |
| Normal | 250ms | cubic-bezier(0.4, 0, 0.2, 1) | Cross-fade between states, card reveal, modal open |
| Slow | 350ms | cubic-bezier(0.4, 0, 0.2, 1) | Page transitions, layout shifts |

CSS custom properties:
```css
--climate-transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
--climate-transition-normal: 250ms cubic-bezier(0.4, 0, 0.2, 1);
--climate-transition-slow: 350ms cubic-bezier(0.4, 0, 0.2, 1);
```

## Allowed Motion Types

### 1. Cross-Fade (Opacity)
Used for: Page navigation, alert appearance/dismissal, modal open/close, tooltip show/hide.

### 2. Subtle Scale (Pressed State)
Used for: Button press, card tap, large action button.

### 3. Focus Ring Appearance
Used for: Keyboard focus indication.

### 4. Skeleton Pulse (Reduced Motion Alternative)
Used for: Loading states.
Standard: Pulse opacity 0.4 → 1 → 0.4 over 1.5s infinite
Reduced motion: Solid color, no animation

## Prohibited Motion

| Motion Type | Reason |
|-------------|--------|
| Parallax scrolling | Vestibular disorder trigger |
| Bouncing elements | Distracting, reduces readability |
| Auto-playing carousels | Vestibular, cognitive load |
| Flashing colors (>3Hz) | Seizure risk |
| Decorative gradient animations | No informational value |
| Spinning loaders without alternative | Use skeleton + text instead |
| Page transitions with sliding | Disorienting on mobile |

## Reduced Motion

All animations are disabled or replaced when `prefers-reduced-motion: reduce`:
- Cross-fade → Instant state change (0ms)
- Scale on press → No scale change
- Focus ring → Instant appearance
- Skeleton pulse → Solid color

## Motion Testing Checklist

- [ ] All animations respect `prefers-reduced-motion`
- [ ] No animation exceeds 350ms
- [ ] No flashing content (>3Hz)
- [ ] No auto-playing media
- [ ] All motion has a non-motion equivalent
- [ ] Focus rings appear instantly (no delay)
- [ ] Skeleton loading works without animation
- [ ] High contrast mode displays correctly
