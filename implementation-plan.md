# Implementation Plan

## Phase 1 & 2: The Consumer Experience (Completed)
- [x] Base Amazon clone UI (App Router, Tailwind).
- [x] Hardcoded Data layer (`src/data/products.ts`).
- [x] **Stateful Variant & Color Selection**: Global state mapping colors and sizes across multiple components.
- [x] **Dynamic ML Confidence Engine**: Custom mathematical model generating live predictions based on User Profiles, Hardware Match, and Location Weather.
- [x] **Variant Rescue UI**: Dynamic nudges with clickable resolutions.
- [x] **Customer Experience Highlights**: Aggregated expectations vs. reality with skeleton loading.
- [x] **Return Simulator**: Pitch economics focusing strictly on High-Margin Amazon Renewed recovery with full customer refunds.
- [x] UI Test coverage (`npm test`).

## Phase 3: Return Flow & AI Recovery (Completed)
- [x] `/returns` route with 5-step wizard (Select Item → Return Reason → Photo Upload → AI Assessment → Confirmation).
- [x] **Smart Prevention Nudges**: Per-product, per-reason nudges that educate (not block). E.g., T-Shirt + "Wrong Size" → "Exchange for Size L".
- [x] **Live API Integration**: Connected to the real Render backend for both `/grading/assess` and `/routing/decide`. Built Next.js API proxies (`/api/proxy/grading` and `/routing`) to completely bypass browser CORS limitations.
- [x] **Intelligent Edge-Case Handling**: Specifically blocks returns and visually flags "Unverifiable" if the ML detects mismatched items (e.g., uploading a t-shirt for an electronics return), gracefully falling back to "acceptable" under the hood to prevent the routing model from panicking.
- [x] **Green Credits**: Sustainability credits (CO₂ saved, items diverted, credits earned) displayed on confirmation.
- [x] **Nav Updated**: "Returns & Orders" in TopBanner now links to `/returns`.
- [x] **Tests Updated**: ProductCard test updated to reflect removal of confidence badge from homepage.

## Phase 4: Seller Return Intelligence Dashboard (Next Step)
**Goal:** Mimic the utilitarian, data-dense look of the current Amazon Seller Central (white backgrounds, crisp borders, blue links) while infusing it with next-generation ML insights to prevent returns without discouraging the seller.

**Implementation Steps:**
1. **Layout & Navigation:** Create `/seller` route replicating the Seller Central aesthetic.
2. **Overview Metrics:** Show core KPIs including "Estimated Money Lost", "Returns Prevented", and "Revenue Retained" to show the financial value of the system.
3. **Main Reasons & Listing Insights:** Provide highly actionable recommendations. The tone must be helpful, not punitive. (e.g., "Add model height and exact dimensions to reduce 'Too Small' returns," or "Add a video showing Bluetooth 5.3 pairing to reduce connectivity complaints").
4. **Return Routing Pipeline:** Show the seller exactly where their returned items went (Renewed, Recycled) and how much margin was recovered to offset the lost money.

## Phase 5: Integration & Polish (Final)
1. Cross-page navigation flows (Product → Return → Green Credits wallet).
2. Full responsive audit (mobile, tablet, desktop).
3. Final accessibility pass.
4. Demo script preparation.
