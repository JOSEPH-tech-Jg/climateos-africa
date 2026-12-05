# ClimateOS Africa - Interaction Specifications

## 1. Navigation

### 1.1 Skip to Main Content (WCAG 2.4.1)

**Trigger:** Keyboard `Tab` on page load  
**Visual:** Visually hidden link, appears on focus  
**Position:** Top-left corner, above all other content  
**Target:** `#main-content` landmark  
**Announcement:** Screen reader reads "Skip to main content"

### 1.2 Main Navigation

**Desktop:** Persistent left sidebar (238px)  
**Mobile:** Hamburger not used — navigation is persistent at top of each page with clear labels  
**Tablet:** Collapsed sidebar (58px, icons only)  
**Active state:** Background #2b5948, text white, icon #C9E6C6  
**Hover state:** Background #2b5948, text white  
**Focus:** 2px amber ring

**Keyboard:** `Tab` cycles through nav items in order. `Enter` activates.

## 2. Button Interactions

### 2.1 Button States

| State | Visual Change | Timing | Trigger |
|-------|---------------|--------|---------|
| Default | Solid brand color | — | Initial |
| Hover | Background 10% darker | 150ms | Mouse over |
| Active (pressed) | Scale to 97%, darker | 100ms | Mouse down / touch |
| Focus | 2px amber ring, offset 2px | 150ms | Keyboard `Tab` |
| Disabled | 50% opacity, no pointer events | — | Form validation |

### 2.2 LargeActionButton (Mobile Primary)

**Touch target:** 56px (exceeds WCAG 44px minimum)  
**Feedback:**
- Press: Scale to 97% (100ms)
- Release: Return to 100% (100ms)
- Focus: Amber ring

**One-tap rule:** Every primary farmer action must complete in a single tap. No nested menus for primary actions.

## 3. Form Interactions

### 3.1 Input Focus

**Default:** 1px #B9C2BE border  
**Focus:** 2px amber ring, no outline  
**Error:** 1px #B3261E border, error text below in red  
**Success:** 1px #386E48 border, checkmark icon  
**Disabled:** 50% opacity, gray background, no pointer events

### 3.2 Validation

**Inline validation:**
- Show error immediately on blur if field invalid
- Error message: 12px, color #B3261E, below input
- Do not validate on every keystroke (avoid distraction)

**Form submission:**
- Show loading state on submit button
- Disable submit button during submission
- On success: show success alert, redirect or clear form
- On failure: show error alert, focus first invalid field

## 4. Channel Selection (SMS / USSD / Voice / Online)

**Behavior:**
- User selects channel via segmented control
- Online: Actions open web pages
- SMS: Actions show SMS draft or USSD code
- USSD: Actions show USSD dial string (e.g., *384#)
- Voice: Actions show phone number or indicate voice not available

**Fallback message:**
```
Report Farm Issue via SMS.
Switch to Online channel to open the app,
or use your phone dialer.
```

**Keyboard:** Each channel option is a `<button role="radio">` with `aria-checked`.

## 5. Offline Mode

### 5.1 Detection

- Listen to `window.navigator.onLine`
- Listen to `online` / `offline` events
- Show offline banner with `aria-live="assertive"`

### 5.2 Visual

```
┌─────────────────────────────────────────────────────────┐
│ 📴 Offline                                              │
│   Actions taken while offline will sync automatically   │
│   when you reconnect. Last synced: 14:32                │
└─────────────────────────────────────────────────────────┘
```

**Spec:**
- `role="alert"`, `aria-live="assertive"`
- Background: #F2F5F3, border-left: 4px #8F4327 (warning)
- Title: 14px, font-weight 600, color #8F4327
- Body: 12px, color #5C7068
- Padding: 16px
- Only visible when `navigator.onLine === false`

### 5.3 Sync Behavior

- Actions queue in IndexedDB
- On reconnection: sync queue, show "Synced" toast
- Sync timestamp: Last synced: HH:MM
- If sync fails: show error, retry automatically every 30 seconds

## 6. Alerts & Notifications

### 6.1 Alert Variants

| Variant | Use | Border | Background | Text |
|---------|-----|--------|------------|------|
| Success | Confirmation | #386E48 | #DCEBE0 | #386E48 |
| Warning | Caution | #8F4327 | #F2F5F3 | #8F4327 |
| Error | Failure | #B3261E | #F2F5F3 | #B3261E |
| Info | Information | #2F7FA3 | #F2F5F3 | #2F7FA3 |

**Spec:**
- `role="alert"`, `aria-live="polite"` (or `assertive` for errors)
- Dismissible with `Esc` key or X button
- X button: 44px touch target, label "Dismiss"
- Auto-dismiss after 5 seconds for success/info only (not errors/warnings)

## 7. Table Interactions

### 7.1 Row Selection

- Hover: Light background #F2F5F3
- Click: Select row (highlight with border)
- Keyboard: `Tab` to row, `Space` to select

### 7.2 Sorting

- Click column header to sort
- Sort indicator: ▲ (ascending) / ▼ (descending)
- Keyboard: `Enter` on column header toggles sort

### 7.3 Pagination

- Previous/Next buttons: 44px touch target
- Page numbers: 44px touch target
- Current page: Bold, forest green
- Keyboard: `Tab` through pagination controls

## 8. Modal / Dialog

**Note:** Minimal use of modals. Prefer inline expansion.

### 8.1 Behavior

- Focus traps inside modal
- `Esc` closes modal
- Click outside closes modal (optional, with confirmation for destructive)
- Focus returns to trigger element on close
- `aria-modal="true"`, `aria-labelledby="modal-title"`

### 8.2 Animation

- Cross-fade in/out (250ms)
- No sliding or bouncing

## 9. Loading States

### 9.1 Skeleton Screens

- Show skeleton while data loads
- Skeleton: Pulse animation (1.5s infinite)
- Color: #E8EBE7 on #F2F5F3
- Reduce motion: Solid color, no pulse

### 9.2 Empty States

- Icon + title + description + primary action
- No decorative illustrations
- Action button: 56px height

## 10. SMS / USSD / Voice Fallback

### 10.1 SMS Fallback

```
Report Farm Issue via SMS.
Switch to Online channel to open the app,
or use your phone dialer.
```

**Behavior:**
- Show SMS draft pre-filled with issue type
- Provide "Copy" button (44px touch target)

### 10.2 USSD Fallback

```
Dial *384# on your phone to access ClimateOS via USSD.
```

**Behavior:**
- Show USSD code in monospace font
- Provide "Copy" button

### 10.3 Voice Fallback

```
Voice channel not available in your region.
Use SMS or USSD instead.
```

**Behavior:**
- Show available alternatives
- No dead ends

## 11. Focus Management

### 11.1 Focus Order

1. Skip link
2. Header (brand, channel selector, offline indicator)
3. Main content (heading, quick actions, cards)
4. Footer

### 11.2 Visible Focus

- 2px solid amber (#FFF5D6)
- 2px offset from element
- Never removed via CSS (`outline: none` prohibited)
- High contrast against all backgrounds

### 11.3 Focus Traps

- Modals: Focus trapped inside modal
- Tooltips: Focus moves to tooltip content
- Off-canvas menus: Focus trapped until closed

## 12. Reduced Motion

**Media query:** `@media (prefers-reduced-motion: reduce)`

**Changes:**
- All animations: `none` or `0.001ms`
- Transitions: `none`
- Skeleton pulse: Solid color
- Button press scale: Disabled
- Cross-fade: Instant

## 13. High Contrast Mode

**Media query:** `@media (forced-colors: active)`

**Changes:**
- All borders use `forced-color-adjust: exact`
- Text uses `CanvasText`
- Backgrounds use `Canvas`
- Focus rings use `Highlight`
- No reliance on background colors for meaning

## 14. Touch Gestures (Mobile)

| Gesture | Action |
|---------|--------|
| Tap | Activate button/link |
| Double tap | Zoom (browser default, not overridden) |
| Swipe | Carousel navigation (optional, with buttons) |
| Long press | Context menu (optional, with alternative) |
| Pinch | Zoom (browser default, not overridden) |

**No gesture-only functionality.** All gestures have button alternatives.

## 15. Error Recovery

### 15.1 Form Errors

- Inline error messages below field
- Error summary at top of form (if multiple errors)
- Focus first invalid field on submit failure
- Error messages: Actionable, not blaming

**Bad:** "Invalid input"  
**Good:** "Phone number must be 10 digits. Example: 0700000000"

### 15.2 Network Errors

- Show offline banner
- Queue actions
- Retry automatically on reconnect
- Manual retry button available

### 15.3 Server Errors (5xx)

- Show error alert with `aria-live="assertive"`
- Provide "Retry" button
- Do not lose user input

## 16. Success Confirmation

**Pattern:**
1. User submits form
2. Button shows loading state
3. On success: Show success alert (auto-dismiss after 5s)
4. Redirect or clear form
5. Log action in audit trail

**Message:**
```
✓ Report submitted successfully.
Reference: KOS-2026-0442
```

## 17. Print Styles

- Hide navigation, buttons, alerts
- Stack content vertically
- Use `CanvasText` / `Canvas` colors
- Page breaks at section boundaries
- URLs shown in parentheses after links

## 18. Testing Checklist

- [ ] All pages reachable via keyboard only
- [ ] Focus never trapped
- [ ] Skip link works
- [ ] All buttons have visible focus ring
- [ ] All images have alt text
- [ ] All icons have aria-label or aria-hidden
- [ ] Color contrast ≥ 7:1 (normal text), 4.5:1 (large text)
- [ ] UI components ≥ 3:1 against adjacent colors
- [ ] Touch targets ≥ 44px (primary ≥ 56px)
- [ ] Offline banner appears when network disconnected
- [ ] SMS/USSD/Voice fallback messages display correctly
- [ ] Screen reader announces status changes
- [ ] Reduced motion disables animations
- [ ] High contrast mode remains usable
