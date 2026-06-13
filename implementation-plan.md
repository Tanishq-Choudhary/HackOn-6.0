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

## Phase 3: Seller Return Intelligence Dashboard (Next Step)
**Goal:** Prove that sellers benefit massively from this system by gaining visibility into return intelligence before the returns even happen.

**Implementation Steps:**
1. **Layout & Navigation:** Create `/seller` route with a professional, data-heavy Amazon Seller Central feel (darker blues, robust data tables, AWS-style charts).
2. **Overview Metrics:** Show core KPI widgets:
   - "Returns Prevented" (Items sold via ML intervention).
   - "Revenue Retained".
   - "Second Life Recovery %".
3. **Listing Recommendations (The Insight Loop):** Provide actionable insights to the seller directly derived from Phase 2. (e.g., "Update your T-Shirt description to mention the athletic fit—we diverted 400 wrong-size purchases this week").
4. **Second Life Routing Analytics:** Show the seller exactly where their returned items went (Renewed, Donated, Recycled) and how much margin was recovered.
