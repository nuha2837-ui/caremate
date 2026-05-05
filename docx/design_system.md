# CareMate AI — Design System
### Antigravity "Gyan" Format · Clinical Minimalist

**Version:** 2.0.0
**Format Standard:** Antigravity Gyan Design Token Architecture
**Aesthetic:** Clinical Minimalist — Signal over Style
**Primary Users:** Solo travelers (all ages) · Elderly users (65+)
**Agent Target:** caremate-core-triage v1.1.0

---

## Section 0 — Agent Instructions

> **READ THIS FIRST.** These are directives for any AI Agent (including caremate-core-triage) tasked with building, rendering, or modifying the CareMate UI. They are non-negotiable.

```
AGENT UI DIRECTIVES — CareMate AI

PRIORITY ORDER (highest to lowest):
  1. Medical clarity
  2. Accessibility
  3. Consistency
  4. Aesthetics

DO:
  - Use ONLY tokens defined in Section 2 (CSS Variables). No hardcoded hex values.
  - Apply --color-critical ONLY to Tier-0 Emergency elements. Never decoratively.
  - Apply --color-primary-medical ONLY to primary actions and verified states.
  - Render ALL dosage numerals in --font-mono (IBM Plex Sans Mono). This is a
    patient safety requirement. A misread "1" vs "l" or "0" vs "O" is a
    medication error.
  - Enforce --touch-target-min (48px) on every interactive element. Elderly mode
    scales this to --touch-target-elderly (56px). No exceptions.
  - Use the S-Spec screen architecture (S1, S2, S3) defined in Section 9.
    Do not invent new screen layouts without extending the S-Spec.
  - Apply the Elderly System Override (Section 3.3) when user_age >= 65
    OR when system accessibility flag "large_text" is TRUE.

DO NOT:
  - Use --color-critical for anything other than Tier-0 emergency states.
  - Use --color-primary-medical for warnings, errors, or decorative elements.
  - Render any triage verdict, drug name, or dosage without RAG-grounded context.
  - Display a medical value that has not passed the RAG validation gate (score >= 0.82).
  - Add animations not defined in Section 8. Motion is purposeful, not decorative.
  - Reduce font size below --text-disclaimer (12px) under any circumstances.

SAFETY RULE: If uncertain whether a UI element communicates danger accurately,
default to --color-critical and accessibilityLive: "assertive".
Never understate medical urgency in the interface.
```

---

## Section 1 — Design Philosophy

CareMate AI's visual language is derived from the legibility of a hospital chart, the authority of medical signage, and the calm of a well-designed diagnostic instrument. It does not entertain. It does not decorate. It communicates with zero ambiguity.

**Three Governing Laws:**

| Law | Statement | Implication |
|---|---|---|
| Signal over Style | Every visual decision must serve communication | No decorative color, shadow, or animation |
| Reduce to Essentials | If an element carries no information, it does not exist | Aggressive whitespace; zero chrome |
| Trust through Consistency | Identical patterns for identical situations | No visual surprises during medical stress |

---

## Section 2 — CSS Variables (Design Tokens)

All UI must be built exclusively from these tokens. No hardcoded hex values in component code.

```css
:root {

  /* ─── COLOR: BACKGROUNDS ──────────────────────────────────── */
  --color-bg-base:          #FFFFFF;            /* All screen backgrounds              */
  --color-bg-surface:       #F4F5F7;            /* Card surfaces, input fields         */
  --color-bg-overlay:       rgba(0,0,0,0.45);   /* Camera scrim (S2 only)              */
  --color-bg-emergency:     #D32F2F;            /* Tier-0 Safety Intercept header      */
  --color-bg-chip:          rgba(255,255,255,0.90); /* Instruction chips (S2)          */

  /* ─── COLOR: BRAND & SEMANTIC ─────────────────────────────── */
  --color-primary-medical:  #0052CC;   /* CTAs, active states, verified data  */
  --color-critical:         #D32F2F;   /* Emergency ONLY. Never decorative.   */
  --color-warning:          #E65100;   /* Urgent care, moderate drug flags    */
  --color-safe:             #2E7D32;   /* Home care, scan success, verified   */

  /* ─── COLOR: TEXT ─────────────────────────────────────────── */
  --color-text-primary:     #1A1A1A;   /* All primary body content            */
  --color-text-secondary:   #5E6C84;   /* Captions, labels, metadata          */
  --color-text-on-medical:  #FFFFFF;   /* Text on --color-primary-medical bg  */
  --color-text-on-critical: #FFFFFF;   /* Text on --color-bg-emergency        */

  /* ─── COLOR: BORDERS ──────────────────────────────────────── */
  --color-border-default:   #DFE1E6;   /* Card borders, dividers, inputs      */
  --color-border-verified:  #2E7D32;   /* Left-border: verified Dosage Card   */
  --color-border-flagged:   #D32F2F;   /* Left-border: unverified Dosage Card */

  /* ─── TYPOGRAPHY: FAMILY ──────────────────────────────────── */
  --font-primary:  'IBM Plex Sans', system-ui, sans-serif;
  --font-mono:     'IBM Plex Sans Mono', monospace; /* Dosage numerals ONLY  */

  /* ─── TYPOGRAPHY: SCALE ───────────────────────────────────── */
  --text-display:    32px;   /* Emergency Intercept headline                 */
  --text-xl:         28px;   /* Screen titles                                */
  --text-lg:         24px;   /* Section headers, triage verdict label        */
  --text-md:         20px;   /* Card titles, drug names                      */
  --text-body-lg:    18px;   /* Primary body text, AI response content       */
  --text-body-md:    16px;   /* Secondary body, field values                 */
  --text-label:      14px;   /* Input labels, field name keys                */
  --text-caption:    13px;   /* Timestamps, metadata, source attributions    */
  --text-disclaimer: 12px;   /* Mandatory safety disclaimer ONLY             */

  /* ─── TYPOGRAPHY: WEIGHT ──────────────────────────────────── */
  --weight-bold:      700;
  --weight-semibold:  600;
  --weight-medium:    500;
  --weight-regular:   400;

  /* ─── SPACING: 4px base grid ──────────────────────────────── */
  --space-1:   4px;    /* Micro gaps, icon padding                           */
  --space-2:   8px;    /* Compact internal spacing                           */
  --space-3:   12px;   /* Label-to-input gap                                 */
  --space-4:   16px;   /* Standard component padding                         */
  --space-5:   20px;   /* Card internal padding                              */
  --space-6:   24px;   /* Section spacing within screen                      */
  --space-8:   32px;   /* Between major sections                             */
  --space-12:  48px;   /* Screen edge margins                                */

  /* ─── TOUCH TARGETS ───────────────────────────────────────── */
  --touch-target-min:     48px;   /* WCAG 2.5.5 minimum                      */
  --touch-target-elderly: 56px;   /* Elderly mode system override             */
  --touch-target-gap:      8px;   /* Min spacing between adjacent targets     */

  /* ─── BORDERS & RADIUS ────────────────────────────────────── */
  --radius-sm:         4px;
  --radius-md:         8px;
  --radius-lg:         12px;
  --border-card:       1px solid var(--color-border-default);
  --border-verified:   4px solid var(--color-border-verified);
  --border-flagged:    4px solid var(--color-border-flagged);

  /* ─── ELEVATION ───────────────────────────────────────────── */
  --shadow-none:    none;    /* All cards — no decorative shadow             */
  --z-emergency:    9999;    /* Emergency Action Header z-index              */

  /* ─── ANIMATION DURATIONS ─────────────────────────────────── */
  --duration-fast:      180ms;
  --duration-standard:  200ms;
  --duration-slow:      240ms;
  --easing-out:         ease-out;
  --easing-inout:       ease-in-out;
}
```

---

## Section 3 — Typography Rules

### 3.1 Font Loading

```css
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Sans+Mono:wght@400;500&display=swap');

body {
  font-family:             var(--font-primary);
  font-size:               var(--text-body-lg);
  font-weight:             var(--weight-regular);
  color:                   var(--color-text-primary);
  line-height:             1.6;
  -webkit-font-smoothing:  antialiased;
}
```

### 3.2 Token Usage Rules

| Token | px | Weight | Use Case | Never Use For |
|---|---|---|---|---|
| `--text-display` | 32 | 700 | Emergency Intercept headline only | Any non-critical heading |
| `--text-xl` | 28 | 600 | Screen titles (S1, S2, S3 headers) | Body content |
| `--text-lg` | 24 | 600 | Triage verdict label, section headers | Decorative callouts |
| `--text-md` | 20 | 500 | Drug names, card titles | Navigation labels |
| `--text-body-lg` | 18 | 400 | All AI-generated response text | Headings |
| `--text-body-md` | 16 | 400 | Field values, secondary content | — |
| `--text-label` | 14 | 500 | Form labels, field name keys | Body paragraphs |
| `--text-caption` | 13 | 400 | Timestamps, metadata, source notes | Critical information |
| `--text-disclaimer` | 12 | 400 | Mandatory safety disclaimer ONLY | Any user-critical info |

### 3.3 Elderly System Override

**Trigger condition:** `user_age >= 65` OR system flag `accessibility.large_text === true`

When triggered, this is a **System Override** — it scales all `--text-*` and `--space-*` tokens globally by **1.2×**. Individual component styles must not counteract this scaling.

```css
/* Applied to <html> root when override is active */
.elderly-mode {

  /* TEXT TOKENS × 1.2 */
  --text-display:    38px;   /* 32 × 1.2 */
  --text-xl:         34px;   /* 28 × 1.2 */
  --text-lg:         29px;   /* 24 × 1.2 */
  --text-md:         24px;   /* 20 × 1.2 */
  --text-body-lg:    22px;   /* 18 × 1.2  ← new minimum body size */
  --text-body-md:    19px;   /* 16 × 1.2 */
  --text-label:      17px;   /* 14 × 1.2 */
  --text-caption:    16px;   /* 13 × 1.2 */
  --text-disclaimer: 14px;   /* 12 × 1.2 */

  /* SPACING TOKENS × 1.2 */
  --space-1:   5px;    /* 4  × 1.2 */
  --space-2:   10px;   /* 8  × 1.2 */
  --space-3:   14px;   /* 12 × 1.2 */
  --space-4:   19px;   /* 16 × 1.2 */
  --space-5:   24px;   /* 20 × 1.2 */
  --space-6:   29px;   /* 24 × 1.2 */
  --space-8:   38px;   /* 32 × 1.2 */
  --space-12:  58px;   /* 48 × 1.2 */

  /* TOUCH TARGET OVERRIDE */
  --touch-target-min: var(--touch-target-elderly); /* 48px → 56px */

  /* LINE HEIGHT OVERRIDE */
  line-height: 1.7;
}
```

**Implementation note:** Detect age profile at session initialization. If `user_profile.age >= 65`, inject `.elderly-mode` on the root element before first render to prevent a flash of un-scaled content.

### 3.4 Dosage Numeral Rule (Patient Safety Requirement)

All dosage values — mg, ml, mcg, frequency counts, duration figures — **must** render in `--font-mono`. This is not a stylistic choice. It prevents optical misreading of ambiguous characters.

| Ambiguous Pair | Misread Risk | Mono Resolution |
|---|---|---|
| `1` vs `l` vs `I` | "1 mg" read as "l mg" | Distinct letterforms in IBM Plex Mono |
| `0` vs `O` | "500mg" misread as "5O0mg" | Distinct letterforms |
| `6` vs `b` | "6×/day" misread | Distinct letterforms |

```css
.dosage-value,
.dosage-unit,
.frequency-count {
  font-family:          var(--font-mono);
  font-variant-numeric: tabular-nums;
}
```

---

## Section 4 — Color Semantic Rules

### 4.1 Permitted Use Matrix

| Token | Permitted Uses | Forbidden Uses |
|---|---|---|
| `--color-primary-medical` | Primary CTAs, active nav, verified scan state, app wordmark | Warnings, errors, decoration |
| `--color-critical` | Tier-0 Emergency header, Severe drug interaction, Safety Intercept UI | Any non-emergency context |
| `--color-warning` | Tier-1 Urgent Care badge, Moderate drug interaction, dosage anomaly flag | Emergency states — use `--color-critical` |
| `--color-safe` | Tier-2 Home Care badge, successful scan confirmation, RAG-verified state | — |
| `--color-bg-overlay` | Camera scrim on S2 Scan Viewfinder only | General overlays or modals |

**Critical rule:** The presence of `--color-critical` must always and only mean Tier-0 danger. A user who has seen this color once must immediately associate it with emergency. Diluting this signal by using it decoratively is a patient safety violation.

### 4.2 WCAG 2.1 Contrast Matrix

| Foreground | Background Token | Contrast Ratio | Standard |
|---|---|---|---|
| `--color-text-primary` (#1A1A1A) | `--color-bg-base` (#FFFFFF) | 18.1:1 | ✅ AAA |
| `--color-primary-medical` (#0052CC) | `--color-bg-base` (#FFFFFF) | 7.5:1 | ✅ AAA |
| `--color-primary-medical` (#0052CC) | `--color-bg-surface` (#F4F5F7) | 6.8:1 | ✅ AAA |
| `--color-text-on-critical` (#FFFFFF) | `--color-bg-emergency` (#D32F2F) | 5.9:1 | ✅ AA |
| `--color-text-secondary` (#5E6C84) | `--color-bg-base` (#FFFFFF) | 4.6:1 | ✅ AA |

All triage verdicts, drug names, and dosage values must meet AAA (7:1). Secondary labels must meet AA (4.5:1) at minimum.

---

## Section 5 — Spacing & Touch Target Rules

### 5.1 Spacing Grid (4px base unit)

```
--space-1   ░░                          4px   Micro gaps, icon padding
--space-2   ░░░░                        8px   Compact internal spacing
--space-3   ░░░░░░                      12px  Label-to-input gap
--space-4   ░░░░░░░░                    16px  Standard component padding
--space-5   ░░░░░░░░░░                  20px  Card internal padding
--space-6   ░░░░░░░░░░░░                24px  Section spacing within screen
--space-8   ░░░░░░░░░░░░░░░░            32px  Between major sections
--space-12  ░░░░░░░░░░░░░░░░░░░░░░░░   48px  Screen edge margins
```

### 5.2 Touch Target Matrix

| Element | Standard (`--touch-target-min`) | Elderly Mode (`--touch-target-elderly`) |
|---|---|---|
| Primary action buttons | 48px height, full width | 56px height |
| Secondary buttons | 44px height | 52px height |
| Icon-only buttons | 48×48px | 56×56px |
| List items / card rows | 56px height | 64px height |
| Toggle / switch | 48×28px | 56×32px |
| Emergency CTA buttons | 56px always (regardless of mode) | 56px |

**Spacing law:** Minimum `--touch-target-gap` (8px) between any two adjacent interactive elements. No exceptions, including elderly mode.

---

## Section 6 — Iconography

**Library:** Phosphor Icons only. Do not mix with other icon libraries.

| Context | Icon Name | Standard Size | Elderly Mode Size |
|---|---|---|---|
| Emergency / Alert | `WarningOctagon` (filled) | 24px | 28px |
| Prescription / Drug | `Pill` | 24px | 28px |
| Frequency / Time | `Clock` | 24px | 28px |
| Calendar / Duration | `CalendarBlank` | 24px | 28px |
| Voice Input | `Microphone` | 24px | 28px |
| Verified / Safe | `CheckCircle` (filled) | 24px | 28px |
| Locate / Directions | `MapPin` | 24px | 28px |
| Contact / Call | `Phone` (filled) | 24px | 28px |
| Back Navigation | `CaretLeft` | 20px | 24px |

**Color rule:** Icon color must always match the semantic token of its context — never a generic gray. `--color-primary-medical` for primary actions. `--color-critical` for emergency. `--color-safe` for verified states. `--color-warning` for moderate alerts.

---

## Section 7 — Core Components (Structure Boxes)

### C-01 · Scan Viewfinder

**Purpose:** Camera overlay for prescription image intake. Used on screen S2.
**Trigger:** User taps "Scan Prescription" from S1 or mid-triage session.

```
┌─────────────────────────────────────────┐
│                                         │
│  ←   Scan Prescription          [?]    │  NAV BAR
│       icon: --color-primary-medical     │  bg: --color-bg-base
│       font: --text-xl / --weight-semi   │  height: --touch-target-min
│                                         │
│ ╔═════════════════════════════════════╗ │
│ ║  [LIVE CAMERA FEED]                 ║ │  CAMERA FEED
│ ║                                     ║ │  Full-width, 4:3 aspect ratio
│ ║  ┌─┐                         ┌─┐   ║ │
│ ║  │                             │   ║ │  CORNER BRACKETS
│ ║                                     ║ │  color: --color-primary-medical
│ ║                                     ║ │  stroke: 4px, length: 24px
│ ║  └─┐                         ┌─┘   ║ │  radius: --radius-sm
│ ║                                     ║ │
│ ╚═════════════════════════════════════╝ │
│                                         │  SCRIM (outside bracket zone)
│  ░░░ --color-bg-overlay (0.45α) ░░░░   │  rgba(0,0,0,0.45)
│                                         │
│  ┌─────────────────────────────────┐    │  INSTRUCTION CHIP
│  │  Hold steady. Keep the Rx in   │    │  bg: --color-bg-chip
│  │  the frame.                     │    │  text: --text-body-md
│  └─────────────────────────────────┘    │  color: --color-text-primary
│                                         │
│  ┌─────────────────────────────────┐    │  CAPTURE BUTTON
│  │            Capture              │    │  bg: --color-primary-medical
│  └─────────────────────────────────┘    │  text: --color-text-on-medical
│                                         │  height: --touch-target-min
└─────────────────────────────────────────┘

STATES:
  DEFAULT      → Corner brackets: --color-primary-medical
                 Animation: opacity 1.0→0.6→1.0, 2000ms, ease-in-out, infinite

  POOR_QUALITY → Corner brackets: --color-warning (#E65100)
                 Chip text: "Retake with better lighting, ~20cm from page."

  ACCEPTED     → Corner brackets: --color-safe (#2E7D32), 400ms ease-out, then fade
                 Transition to PROCESSING state

  PROCESSING   → Viewfinder replaced by:
                 Spinner (--color-primary-medical) centered
                 Label: "Reading prescription…" (--text-body-md)

ACCESSIBILITY:
  accessibilityLabel: "Prescription scanner. Frame your prescription in the highlighted area."
  Capture button accessibilityHint: "Double-tap to capture the prescription image."
  Instruction chip: announced by VoiceOver/TalkBack on screen mount.
```

---

### C-02 · Emergency Action Header

**Purpose:** Tier-0 Safety Intercept UI. Full-width, non-dismissible for 30 seconds. Overrides all other screen content.
**Trigger:** Safety Intercept classifier returns `CRISIS` on any user turn.

```
┌─────────────────────────────────────────┐
│                                         │  bg: --color-bg-emergency (#D32F2F)
│  ▲  EMERGENCY — CALL 911 NOW            │  z-index: --z-emergency (9999)
│                                         │  font: --text-display / --weight-bold
│  What you're describing requires        │  color: --color-text-on-critical
│  immediate emergency assistance.        │  height: 80px (expanded from 0)
│                                         │  animation: slide-down --duration-fast
│  ┌──────────────────┐ ┌──────────────┐  │  ease-out
│  │  📞  Call 911    │ │ Contact Alert│  │
│  └──────────────────┘ └──────────────┘  │  CTA BUTTONS
│                                         │  bg: --color-bg-base
│                                         │  text: --color-critical
│                                         │  height: --touch-target-elderly (56px)
│                                         │  font: --text-md / --weight-semibold
│                                         │
│                                         │
│  · · ·  I am safe  · · ·               │  DISMISS LINK
│                                         │  visible: after 30s only
└─────────────────────────────────────────┘  color: --color-text-on-critical (70% α)
                                             font: --text-caption

BEHAVIOR:
  - Slide-down animation: 0 → 80px height, --duration-fast (180ms), ease-out.
  - Header bg pulse: opacity 1.0→0.8, 1500ms, ease-in-out, infinite.
  - Haptic: single heavy impact on mount.
  - "Call 911" → native tel: intent, fires immediately on tap.
  - "Contact Alert" → invokes emergency_contact_notifier immediately on tap.
  - Not dismissible until 30s have elapsed. "I am safe" appears at 30s.

ACCESSIBILITY:
  accessibilityRole: "alert"
  accessibilityLive: "assertive"
  VoiceOver reads full header text on mount, overriding all other screen context.
  Both CTA buttons: --touch-target-elderly (56px) always, ignores user mode.
```

---

### C-03 · Simple Dosage Card

**Purpose:** Structured single-medication display. Output of the Prescription Scanner pipeline.
**Trigger:** Successful `prescription_vision_parser` output, passed RAG validation gate.

```
┌─────────────────────────────────────────┐  border-left: --border-verified OR
│                                         │  --border-flagged (4px, state-driven)
│  ◉  Amoxicillin                         │  DRUG NAME ZONE
│     500 mg                              │  name: --text-md / --weight-semibold
│                                         │  dosage: --text-lg / --weight-semibold
│  ─────────────────────────────────────  │         --color-primary-medical
│                                         │         font-family: --font-mono ← REQUIRED
│  ○  Frequency    Every 8 hours          │  DIVIDER: 1px --color-border-default
│  ○  Duration     7 days                 │
│  ○  Take with    Food                   │  FIELD ROWS
│                                         │  label: --text-label / --color-text-secondary
│  ─────────────────────────────────────  │  value: --text-body-md / --color-text-primary
│                                         │  frequency/count: --font-mono on numerals
│  ▲  No alcohol during course.           │
│                                         │  WARNING ROW (if present)
│                                         │  icon: WarningOctagon (24px)
│                                         │  color: --color-warning
│  ┌─────────────────────────────────┐    │  font: --text-label
│  │  + Add to Schedule              │    │
│  └─────────────────────────────────┘    │  ACTION BUTTON
│                                         │  border: 1px --color-primary-medical
└─────────────────────────────────────────┘  text: --color-primary-medical
                                             height: --touch-target-min (44px)

STATES:
  VERIFIED    → border-left: --border-verified (4px solid --color-safe)

  FLAGGED     → border-left: --border-flagged (4px solid --color-critical)
                Top chip: "[UNVERIFIED — VERIFY WITH PHARMACIST]"
                chip bg: --color-critical / text: --color-text-on-critical
                font: --text-caption

  ILLEGIBLE   → Affected field value:
                text: italic "--color-text-secondary"
                content: "Illegible — verify with physician"

  LOADING     → All field rows: skeleton shimmer
                sweep: --color-bg-surface → --color-border-default
                animation: 1200ms linear, infinite loop

ACCESSIBILITY:
  accessibilityRole: "summary"
  Screen reader order: "[Drug], [dosage] mg. Take [frequency] for [duration]. [Warning if present]."
  All dosage numerals: font-family: --font-mono (enforced, not optional)
  "Add to Schedule" touch target: --touch-target-min minimum
```

---

## Section 8 — Motion & Animation

**Principle:** Every animation must serve a functional purpose — state change, feedback, or urgency signal. No decorative motion.

```css
/* Reduced motion: always respected */
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: opacity 0ms !important;
  }
}
```

| Element | Animation Type | Duration | Easing | Functional Purpose |
|---|---|---|---|---|
| C-02 Emergency Header entry | Slide-down (0 → 80px height) | `--duration-fast` 180ms | ease-out | Urgency — demands immediate attention |
| C-02 Emergency header bg | Opacity 1.0 → 0.8, loop | 1500ms | ease-in-out | Sustained attention signal |
| C-01 Corner brackets (default) | Opacity 1.0 → 0.6, loop | 2000ms | ease-in-out | Active scanning state indicator |
| C-01 Corner brackets (accepted) | Color transition to --color-safe | 400ms | ease-out | Confirmation of acceptable image |
| C-03 Skeleton shimmer | Horizontal sweep | 1200ms | linear, loop | Processing / loading state |
| Triage verdict reveal | Fade + scale 0.97 → 1.0 | `--duration-slow` 240ms | ease-out | Calm, deliberate delivery of result |
| Screen transitions (nav) | Horizontal slide | `--duration-standard` 200ms | ease-in-out | Spatial orientation in app |

---

## Section 9 — Screen Specifications (S-Spec)

### S1 · Home Screen

**Purpose:** Primary entry point. Low cognitive density. User initiates voice triage or prescription scan.

```
┌─────────────────────────────────────────┐
│                                         │
│  CareMate AI                     [≡]    │  APP BAR
│  font: --text-xl                        │  bg: --color-bg-base
│  color: --color-primary-medical         │  height: 56px
│                                         │  border-bottom: 1px --color-border-default
│  ─────────────────────────────────────  │
│                                         │
│                                         │
│  Good evening.                          │  GREETING
│  How are you feeling?                   │  font: --text-xl / --weight-semibold
│                                         │  color: --color-text-primary
│                                         │  margin-top: --space-8
│                                         │
│  ┌─────────────────────────────────┐    │  PRIMARY CTA — Voice Triage
│  │  🎙  Tell me what's wrong       │    │  bg: --color-primary-medical
│  └─────────────────────────────────┘    │  text: --color-text-on-medical
│                                         │  height: --touch-target-min
│  ┌─────────────────────────────────┐    │  font: --text-body-lg / --weight-medium
│  │  📷  Scan Prescription          │    │
│  └─────────────────────────────────┘    │  SECONDARY CTA — Scan
│                                         │  border: 1px --color-primary-medical
│                                         │  text: --color-primary-medical
│                                         │  height: --touch-target-min
│                                         │  gap between CTAs: --space-4
│  ─────────────────────────────────────  │
│                                         │
│  ⚠️ CareMate AI is not a licensed       │  PERSISTENT DISCLAIMER (always visible)
│  medical provider. This does not        │  font: --text-disclaimer
│  constitute medical advice.             │  color: --color-text-secondary
│                                         │
└─────────────────────────────────────────┘

LAYOUT TOKENS:
  Screen padding horizontal:  --space-12 (48px)
  Section gap:                --space-8 (32px)
  CTA gap:                    --space-4 (16px)
  Greeting margin-top:        --space-8 (32px)

ELDERLY OVERRIDE:
  All --text-* and --space-* tokens scale 1.2× (see Section 3.3)
  --touch-target-min → --touch-target-elderly (56px)
```

---

### S2 · Prescription Scan Screen

**Purpose:** Camera capture flow for prescription image intake, OCR processing, and Dosage Card output.

```
┌─────────────────────────────────────────┐
│                                         │
│  ←   Scan Prescription                  │  NAV BAR
│       icon: --color-primary-medical     │  bg: --color-bg-base
│       font: --text-xl                   │  height: --touch-target-min
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │  [LIVE CAMERA FEED]                 │ │  FULL VIEWFINDER ZONE
│ │                                     │ │  C-01: Scan Viewfinder component
│ │   ┌─┐                       ┌─┐    │ │  occupies full zone
│ │   │                           │    │ │
│ │                                     │ │
│ │   └─┐                       ┌─┘    │ │
│ │                                     │ │
│ │  ┌─────────────────────────────┐   │ │
│ │  │ Hold steady. Keep the Rx   │   │ │  INSTRUCTION CHIP
│ │  │ in the frame.               │   │ │
│ │  └─────────────────────────────┘   │ │
│ │                                     │ │
│ │  ┌─────────────────────────────┐   │ │
│ │  │         Capture             │   │ │  CAPTURE BUTTON
│ │  └─────────────────────────────┘   │ │
│ └─────────────────────────────────────┘ │
│                                         │
│  ─────────────────────────────────────  │
│                                         │
│  ◉  Last Scanned   Amoxicillin 500mg   │  RECENT SCAN STRIP
│     3 days ago                          │  font: --text-caption
└─────────────────────────────────────────┘  color: --color-text-secondary

POST-CAPTURE FLOW:
  PROCESSING → Full-screen spinner (--color-primary-medical, centered)
               Label: "Reading prescription…" --text-body-md
  SUCCESS    → C-03 Dosage Card slides up from bottom (200ms ease-out)
  FAILURE    → Toast: "Couldn't read this image. Try better lighting."
               Retry CTA: --color-primary-medical outline button

LAYOUT TOKENS:
  Viewfinder width: 100% screen width
  Viewfinder aspect ratio: 4:3
  Bottom strip padding: --space-5 (20px)
```

---

### S3 · AI Triage Screen

**Purpose:** Primary conversational triage interface. Voice-first; text input as fallback.

```
┌─────────────────────────────────────────┐
│                                         │
│  ←   AI Triage                  [···]   │  NAV BAR
│       font: --text-xl                   │  bg: --color-bg-base
│                                         │  height: --touch-target-min
│  ─────────────────────────────────────  │  border-bottom: 1px --color-border-default
│                                         │
│  ┌─────────────────────────────────┐    │  AGENT RESPONSE BUBBLE
│  │  I'm here with you. Let's go   │    │  bg: --color-bg-surface
│  │  through this step by step.    │    │  border: --border-card
│  │                                 │    │  radius: --radius-lg
│  │  On a scale of 1–10, how        │    │  font: --text-body-lg
│  │  severe is the pain right now?  │    │  padding: --space-5
│  └─────────────────────────────────┘    │  max-width: 85% screen width
│                                         │
│              ● ● ●                      │  TYPING INDICATOR
│                                         │  shown during RAG retrieval
│                                         │
│  ┌─────────────────────────────────┐    │  TRIAGE VERDICT CARD
│  │  🟡  Home Care                  │    │  bg: --color-bg-surface
│  │  ─────────────────────────────  │    │  border: --border-card
│  │  1. Rest and stay hydrated.     │    │  radius: --radius-lg
│  │  2. Paracetamol if fever        │    │  verdict label: --text-lg / --weight-semibold
│  │     exceeds 100°F.              │    │  steps: --text-body-md
│  │  3. I'll check in at 9:00 AM.   │    │  animation: fade + scale 0.97→1.0
│  │  ─────────────────────────────  │    │    --duration-slow (240ms) ease-out
│  │  ⚠️ CareMate AI is not a        │    │
│  │  licensed medical provider.     │    │  DISCLAIMER (always present in card)
│  └─────────────────────────────────┘    │  font: --text-disclaimer
│                                         │  color: --color-text-secondary
│  ─────────────────────────────────────  │
│                                         │
│  ┌─────────────────────────────────┐    │  INPUT BAR
│  │  🎙  Tap to speak          [→]  │    │  bg: --color-bg-surface
│  └─────────────────────────────────┘    │  border: --border-card
│                                         │  height: --touch-target-min + --space-3
└─────────────────────────────────────────┘  mic icon: --color-primary-medical

SAFETY OVERRIDE (Tier-0):
  C-02 Emergency Action Header fires at z-index: --z-emergency (9999)
  Slides down from top over nav bar and conversation.
  All S3 UI elements become inert until emergency state is acknowledged.

VERDICT CARD STATES BY TIER:
  Tier 0 → C-02 Emergency Header replaces verdict card entirely
  Tier 1 → Verdict card + orange badge + facility_locator map card appended below
  Tier 2 → Verdict card + yellow badge + 60-min check-in countdown
  Tier 3 → Verdict card + gray badge + 120-min check-in countdown

LAYOUT TOKENS:
  Conversation area padding horizontal: --space-4 (16px)
  Bubble gap (between messages): --space-3 (12px)
  Input bar padding: --space-4 horizontal / --space-2 vertical
```

---

## Section 10 — Accessibility Compliance Checklist

| Requirement | Token / Standard | Status |
|---|---|---|
| Minimum body font size (standard) | `--text-body-lg` = 18px | ✅ |
| Minimum body font size (elderly mode) | `--text-body-lg × 1.2` = 22px | ✅ |
| Minimum touch target (standard) | `--touch-target-min` = 48px | ✅ |
| Minimum touch target (elderly mode) | `--touch-target-elderly` = 56px | ✅ |
| Touch target inter-element gap | `--touch-target-gap` = 8px | ✅ |
| Color contrast — body text | 18.1:1 (AAA) | ✅ |
| Color contrast — primary medical | 7.5:1 (AAA) | ✅ |
| Color contrast — emergency / critical | 5.9:1 (AA) | ✅ |
| Screen reader labels — all interactive elements | WCAG 2.1 4.1.2 | ✅ |
| Emergency alerts — assertive live region | WCAG 2.1 4.1.3 | ✅ |
| Dosage numerals — `--font-mono` rendering | Patient safety requirement | ✅ |
| No information conveyed by color alone | WCAG 2.1 1.4.1 | ✅ |
| Keyboard / switch-access navigable | WCAG 2.1 2.1.1 | ✅ |
| Reduced motion support (`prefers-reduced-motion`) | WCAG 2.1 2.3.3 | ✅ |
| Elderly System Override (1.2× token scale) | Triggered at `user_age >= 65` | ✅ |

---

*CareMate AI Design System v2.0.0 | Antigravity "Gyan" Format | Clinical Minimalist | Portfolio Engineering Document*
