# Tasks: Project PACT (Modern & Clear Design)

## Context

Project PACT: Decentralized Escrow Marketplace.
Style: Modern, Clean, Minimalist. Fokus pada accessibility dan clarity.
Tech Stack: Next.js, Tailwind v4, shadcn/ui.

---

## Phase 1: Global Styles & Theme (Tailwind v4)

- [x] Configure `globals.css` with Modern Variables:
  - `--color-primary`: #2563EB
  - `--color-background`: #F8FAFC
  - `--radius-standard`: 12px
  - `--shadow-soft`: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)
- [x] Setup Google Fonts: **Plus Jakarta Sans** (Heading) & **Inter** (Body).

## Phase 2: Component Overrides (shadcn/ui)

- [ ] Customizing `Button`:
  - Use `rounded-lg`, subtle hover transitions, and shadow-sm.
- [ ] Customizing `Card`:
  - Set `bg-white`, `border-slate-100`, `shadow-soft`, and `rounded-2xl`.
- [ ] Customizing `Input`:
  - Subtle borders that focus with a soft primary glow.

## Phase 3: Dashboard Layout

- [ ] Create **Sidebar/Navbar**: Minimalist navigation with soft active states.
- [ ] Create **Stat Cards**: Display balance and active pacts with clean icons.
- [ ] Create **Pact List Table/Grid**: Use high white space and clear status badges (Pill style).

## Phase 4: Web3 Integration

- [ ] Implement RainbowKit with "Light Mode" theme to match the UI.
- [ ] Create `useEscrow` hook for contract interactions.

---

## Implementation Rules:

1. **Cleanliness**: Minimal lines, maximum white space.
2. **Depth**: Use z-axis (shadows) instead of borders to separate sections.
3. **Micro-interactions**: Add smooth transitions (0.2s ease-in-out) for all hover states.
