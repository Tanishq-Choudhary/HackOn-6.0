# Agent Guide - Second Life Commerce

## Golden Rules for the Next Agent
1. **HYBRID API APPROACH**: For the front-end Product Pages (Purchase Confidence), do NOT use external APIs; everything must be hardcoded for instant UI updates and specific personalization. However, for the **Returns Flow (AI Grading & Routing)**, you MUST use the live Render endpoints (`https://second-life-commerce-backend.onrender.com`) via the Next.js `/api/proxy` routes to bypass CORS.
2. **MAINTAIN AMAZON NATIVE UI**: Stick to the Tailwind colors (`#232F3E` for dark, `#FF9900` for orange, `#007185` for links). The consumer app looks like Amazon.com. The Seller Dashboard (`/seller`) should strictly mimic the utilitarian, data-dense look of **Amazon Seller Central**.
3. **PITCH ECONOMICS ARE CRITICAL**: Remember the core hackathon defense—we do NOT charge customers restock fees. They get full refunds. Amazon recovers money by routing products immediately to high-margin **Amazon Renewed** or **Warehouse Deals**. Do not break this narrative.
4. **EMBRACE HYPER-PERSONALIZATION**: The ML logic heavily relies on mocking Amazon's vast data lake (Location, Purchase History, User Profiles). Always lean into this when generating new data.
5. **EDUCATE, NEVER DISCOURAGE**: All nudges, scores, and suggestions must feel helpful. We are an assistant, not a gatekeeper. The customer can always proceed. The goal is to prevent returns by helping people buy the RIGHT product, not by stopping them from buying.

## Current State of the Codebase

### Routes
- `/` — Homepage (Amazon clone with product grids, deals, Second Life shelf)
- `/product/[id]` — Product Detail Page (Confidence Card, Variant Rescue, Return Insights, Return Simulator, Second Life Alternative)
- `/returns` — **NEW** Full 5-step return flow (Order Select → Reason + Prevention Nudge → Photo Upload → AI Grade → Confirmation + Green Credits)
- `/seller` — Seller Dashboard (placeholder, Phase 4)

### Key Components
- **ConfidenceCard** (`src/components/product/ConfidenceCard.tsx`): Dynamic ML engine. Calculates scores on the fly based on Size + Color + Product. Theme is strictly tied to score (≥85 = green, <85 = yellow). Accepts `activeVariant` and `activeColor` from parent.
- **VariantRescue** (`src/components/product/VariantRescue.tsx`): Contains `VARIANT_DATA` with tech variants (Bluetooth editions), clothing sizes, and colors. State is lifted to the ProductPage.
- **ReturnSimulator** (`src/components/product/ReturnSimulator.tsx`): Shows full customer refund + Amazon recovery amount. Prices must match `products.ts` exactly.
- **Returns Flow** (`src/app/returns/page.tsx`): Complete 5-step wizard. Prevention nudges are mapped per product+reason in `PREVENTION_NUDGES`. AI grading results are mapped per product in `AI_GRADING`. Recovery amounts must match `secondLifeProducts` in `products.ts`.

### Data Sources
- `src/data/products.ts` — 5 main products + 5 second-life variants. All prices here are the source of truth.
- Component-level hardcoded maps (ConfidenceCard, VariantRescue, ReturnSimulator, Returns page) — All must stay consistent with products.ts prices.

## Up Next: Phase 4 - The Seller Dashboard
The next phase is building the Seller Dashboard at `/seller`. It must mimic the actual Amazon Seller Central UI and show:
- How Project Insight is preventing returns.
- Financial impact (Estimated money lost vs. Revenue retained via Second Life).
- Helpful, actionable listing insights to fix issues (e.g., "Add model height/size", "Add video for pairing") without discouraging the seller.
- Return pipeline analytics showing where returned items went.
