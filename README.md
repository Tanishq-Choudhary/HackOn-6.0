# Project Insight: AI-Powered Return Intelligence

Project Insight is an end-to-end Return Intelligence platform designed to optimize the e-commerce reverse logistics lifecycle. By leveraging machine learning, computer vision, and natural language processing, Insight prevents unnecessary returns, recovers value from unavoidable returns, and improves future product listings.

## Features

1. **Phase 1: Prevent (Pre-Purchase Interventions)**
   - **Dynamic Purchase Confidence Scores:** Analyzes customer profile, product dimensions, and compatibility specs in real-time.
   - **Behavioral Nudges:** Alerts users to sizing mismatches, tech incompatibility, and color discrepancies before checkout.

2. **Phase 2: Recover (Smart Returns Portal)**
   - **Computer Vision Grading:** Automatically assesses item condition via uploaded photos (e.g., "Like New", "Scratched").
   - **Intelligent Routing:** Dynamically routes returns to the most profitable channel (e.g., Amazon Renewed, Warehouse Deals, or Certified Recycle) to maximize recovery value.

3. **Phase 3: Improve (Seller Dashboard)**
   - **NLP Listing Insights:** Aggregates unstructured return feedback into actionable insights.
   - **Feedback Loop:** Suggests specific listing improvements (e.g., "Add a sizing chart", "Update color description") to proactively reduce future return rates.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS + Custom CSS Modules
- **UI Components:** React, React Icons
- **Testing:** Jest, React Testing Library

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to explore the platform.

## Architecture

Project Insight uses a component-driven architecture:
- `src/components/home/`: Deal shelves and entry points.
- `src/components/product/`: Core Prevent Phase logic (`ConfidenceCard.tsx`, `ReturnInsights.tsx`).
- `src/app/returns/`: The Recover Phase intercept portal.
- `src/app/seller/`: The Improve Phase data dashboard.

## Testing
Run the test suite using:
```bash
npm run test
```
