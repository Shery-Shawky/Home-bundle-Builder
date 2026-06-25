# Security System Builder

A React prototype of Wyze's **Security System Builder** — a two-column experience where shoppers assemble a home security system via a 4-step accordion builder, with a live review panel that stays in sync.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production build

```bash
npm run build
npm run preview
```

## Features

- **4-step accordion builder** — Cameras, Plan, Sensors, and Accessories
- **Product cards** — badges, variant selectors, quantity steppers, and pricing
- **Per-variant quantities** — each color variant tracks its own count; the card stepper edits the active variant
- **Live review panel** — grouped line items (Cameras, Sensors, Accessories, Plan) with synced steppers and running totals
- **Save for later** — persists configuration to `localStorage` and restores on return
- **Responsive layout** — desktop matches the Figma; stacks cleanly on tablet and mobile

## Project Structure

```
src/
  data/catalog.json       # Products, steps, shipping, and initial seed state
  types/                  # TypeScript interfaces
  context/                # React context for cart & builder state
  components/             # UI components (Builder, ReviewPanel, ProductCard, etc.)
  utils/                  # Cart logic, pricing, formatting
public/products/          # Product SVG placeholders
```

## Data Model

All products and steps are defined in `src/data/catalog.json`. Initial quantities in `initialState` seed the app to match the design on first load (2 cameras selected, pre-populated sensors/accessory/plan in the review panel).

Cart keys use `productId` for products without variants, or `productId:variantId` when color options exist.

## Decisions & Tradeoffs

- **Local JSON over API** — Data is imported directly from `catalog.json` for simplicity. A small API layer could serve the same file with minimal changes.
- **Placeholder product images** — SVG illustrations stand in for real Wyze product photography.
- **Plan exclusivity** — Selecting a subscription plan clears other plan selections (only one plan at a time).
- **Variant chip styling** — Active/inactive chip visual polish is minimal; selection and quantity behavior are fully implemented.
- **Checkout** — Shows a confirmation alert; no backend checkout flow.
- **Totals** — Computed dynamically from unit prices × quantities. Minor rounding differences vs. the static Figma totals are possible when quantities change from the seed state.

## Tech Stack

- React 19 + TypeScript
- Vite 8
- CSS custom properties (no UI framework)
