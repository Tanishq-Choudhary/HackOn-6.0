# Agent Guide - Second Life Commerce

## Golden Rules for the Next Agent
1. **NO EXTERNAL APIs**: Do NOT attempt to wire up actual LLM APIs or backend servers for the ML predictions. The user explicitly requested everything be HARDCODED for maximum demo reliability and hyper-specific personalization.
2. **MAINTAIN AMAZON NATIVE UI**: Stick to the Tailwind colors (`#232F3E` for dark, `#FF9900` for orange, `#007185` for links). Ensure UI elements look like official Amazon widgets.
3. **PITCH ECONOMICS ARE CRITICAL**: Remember the core hackathon defense—we do NOT charge customers restock fees. They get full refunds. Amazon recovers money by routing products immediately to high-margin **Amazon Renewed** or **Warehouse Deals**. Do not break this narrative.
4. **EMBRACE HYPER-PERSONALIZATION**: The ML logic heavily relies on mocking Amazon's vast data lake (Location, Purchase History, User Profiles). Always lean into this when generating new data.

## Current State of the Codebase
- **Product Page (`/product/[id]`)**: Fully wired up with a shared global state (`activeVariant`, `activeColor`). 
- **ConfidenceCard (`src/components/product/ConfidenceCard.tsx`)**: Contains the massive, dynamic `getConfidencePrediction` engine. If adding new products, add them here. It mathematically computes scores based on combined size and color data.
- **VariantRescue (`src/components/product/VariantRescue.tsx`)**: Contains the `VARIANT_DATA` object handling tech variants, sizes, and colors.
- **Data Source (`src/data/products.ts`)**: Contains the 5 master products. All prices here must perfectly match the recovery logic in the Return Simulator.

## Up Next: Phase 3 - The Seller Dashboard
The next phase is building the Seller Dashboard. It must show:
- How Project Insight is preventing returns for the seller.
- Financial savings (revenue retained).
- Recommendations for fixing product listings based on the ML data (e.g., "Change your T-shirt description to mention Athletic Fit").
