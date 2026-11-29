# Design: PolyRoutine

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: modern-minimal
- Shape of the first page: Conversational FAQ (Landing) + app screen (Workstation shell and 5 views)
- Theme: Dusk (deal 2/3, seed offline-first-timetable-curriculum-tracker-600f·9bdc617c·2026-11-29·r1) · dials: `fog/periwinkle-apricot/glass` · modes: dark (default slate) + light (bone wells)
- Axes: dark/grotesk-sans/cool · posture: committed

## Tokens
`src/tokens.css` is the source of truth. The roles:
```css
@theme static {
  --color-paper: oklch(17.5% 0.014 268); --color-paper-2: oklch(21% 0.016 268); --color-paper-3: oklch(25% 0.017 268);
  --color-ink: oklch(96% 0.006 75); --color-ink-2: oklch(85% 0.010 262); --color-muted: oklch(70% 0.016 262); --color-rule: oklch(30% 0.016 266);
  --color-accent: oklch(77% 0.10 274); --color-accent-ink: oklch(19% 0.035 274); --color-accent-hi: oklch(84% 0.085 274); --color-focus: oklch(80% 0.10 274);
  --color-accent-2: oklch(83% 0.095 62); --color-well: oklch(95.5% 0.008 75); --color-well-ink: oklch(21% 0.016 268);
  --font-display: "Wix Madefor Display", ui-sans-serif, system-ui, sans-serif; --font-body: "Wix Madefor Text", ui-sans-serif, system-ui, sans-serif;
  --radius-card: 18px; --radius-inner: 10px; --radius-pill: 999px; --rule-hair: 1px;
}
```
The spacing scale, type scale, smoked glass (`--glass`, `--glass-hi`), and light bone-well overrides (`[data-theme="light"]` / `[data-mode="light"]`) live in `src/tokens.css`.

## Controls
- Primary: periwinkle pill (`--color-accent` under `--color-accent-ink`) with lit top edge · radius `999px` · 48px on Landing, 38px (44px hit target) in Workstation
- Secondary: frosted slate or fog pill · same radius and height
- Tabs & selectors: ruled lists or quiet pills with periwinkle active indicator (no boxed mono segments)
- Inputs: 1px `--color-muted` border on `--color-paper-3`, `10px` radius, inset 2px `--color-focus` ring

## Motion
- Character: calm and unhurried via `motion/react` (`--ease-out`, staggered section and row entrances, smooth cross-fading panes, scroll-grown weekly progress bars, slow 48s hero dawn drift); `<MotionConfig reducedMotion="user">` collapses all animations under reduced motion.

## Exports
`src/tokens.css` (Tailwind v4 `@theme static` + `:root` + `[data-theme="light"]`) and `src/base.css` (imported in `layer(base)` via `src/index.css`).
