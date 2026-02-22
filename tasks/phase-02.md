# Tasks: Project PACT - Landing Page Implementation

## Context

Project PACT: Escrow Marketplace.
Style: Modern, Clean, High-End Minimalist (Light mode focus, soft shadows, rounded-2xl).
Vibe: Anti-mainstream Web3. No floating 3D coins, no dark space backgrounds. Focus on crisp typography, white space, and human problems.
Tech Stack: Next.js, Tailwind v4, shadcn/ui, Framer Motion.

---

## Phase 1: Setup & Dependencies

- [x] Install `framer-motion` for smooth, modern reveal animations.
- [x] Install `lucide-react` for clean, minimalist icons.
- [x] Configure a global utility wrapper `<FadeIn>` using Framer Motion to animate elements upwards gracefully as they enter the viewport.

## Phase 2: Hero Section (The Hook)

**Goal:** Make an instant impact. High contrast typography, massive headline.

- [x] **Layout:** Centered text, massive font size, soft glowing background blob (Primary color #2563EB with high blur/opacity 10%).
- [x] **Wording:**
  - `Badge`: "✨ The New Standard for Freelance Agreements"
  - `Headline` (H1, Tracking Tight): "Never Chase an Invoice Again."
  - `Sub-headline` (Text Slate-500, Max-w-2xl): "PACT uses immutable smart contracts to lock funds and guarantee payments. Clients get the work they paid for. Freelancers get paid the second they deliver. Zero trust required."
- [x] **CTA Buttons:**
  - Primary: "Start a Pact" (Solid Blue, soft shadow).
  - Secondary: "How it Works" (Ghost button, clean border).

## Phase 3: Problem Agitation (The "Why")

**Goal:** Relate to the user's pain points before introducing the features.

- [x] **Layout:** Two-column text or a clean horizontal ticker.
- [x] **Wording:** "Freelancers lose $50B yearly to unpaid invoices. Clients lose just as much to ghosting contractors. Let code fix the human error."

## Phase 4: Feature Showcase (Bento Grid Layout)

**Goal:** Use a modern "Bento Box" grid (asymmetric rounded cards) to explain the core features visually without walls of text.

- [x] **Card 1 (Large - Escrow):**
  - `Icon`: Lock / Shield
  - `Title`: "Code-Guaranteed Escrow."
  - `Copy`: "Funds are locked on the blockchain the moment the project starts. Nobody touches the money until the work is verified."
- [x] **Card 2 (Medium - Crypto/Stablecoin):**
  - `Icon`: Wallet / Coins
  - `Title`: "Stablecoin Ready."
  - `Copy`: "Get paid in USDC or USDT. Escape crypto volatility while keeping the security of Web3."
- [x] **Card 3 (Medium - IPFS Delivery):**
  - `Icon`: Cloud / File check
  - `Title`: "Uncensorable Proof of Work."
  - `Copy`: "Deliverables are hashed and stored on IPFS. Indisputable proof that you did the job."
- [x] **Card 4 (Wide - Dispute Resolution):**
  - `Icon`: Scale / Gavel
  - `Title`: "Fair Dispute Resolution."
  - `Copy`: "Disagreements happen. Our built-in arbitration protocol ensures a neutral third party can resolve conflicts without holding your funds hostage."

## Phase 5: Interactive "Trust" Demo (Anti-Mainstream Touch)

**Goal:** Show, don't just tell.

- [x] Create a minimalist interactive component: A toggle switch or a slider showing "Client Funds" moving into a "Smart Contract Vault", and then unlocking to "Freelancer Wallet".
- [x] Use soft colors (Slate-100 to Emerald-100) to indicate successful transfer.

## Phase 6: Footer & Final CTA

- [x] Massive CTA at the bottom: "Stop hoping you'll get paid. Guarantee it."
- [x] Minimalist footer with links: App, GitHub (Portfolio Link), Smart Contract Address.

---

## Agent Guidelines:

1. **Framer Motion:** Keep animations subtle. `duration: 0.5, ease: "easeOut"`.
2. **Spacing:** Use generous padding (e.g., `py-24` or `py-32` between sections).
3. **Typography:** Use `tracking-tight` for large headings to make them look premium. Use `text-balance` for all paragraphs.
