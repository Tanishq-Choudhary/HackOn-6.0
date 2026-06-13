# Amazon HackOn Season 6 — Second Life Commerce

## The Vision
Most returns are not caused by fraud or indecision. They happen because customer expectations differ from product reality. 
Project Insight moves Amazon's return intelligence upstream into the purchase journey, helping customers make better decisions before buying while ensuring every returned product finds the most valuable and sustainable second life.

## What's Completed

### Phase 1: Foundation (Complete)
- Initialized Next.js App Router project with Tailwind CSS.
- Built native Amazon-style UI (TopBanner, NavBar, Deals, Carousels).
- Established central mock database (`src/data/products.ts`) with 5 highly specific demo products.

### Phase 2: The ML Product Experience (Complete)
We successfully built a hyper-personalized, dynamic ML prediction engine directly into the Product Page:
- **Purchase Confidence Score**: A highly dynamic engine calculating risk based on:
  - **User Profile Context**: E.g., Size mapping ("You usually wear L").
  - **Hardware Compatibility**: E.g., "Bluetooth 5.3 pairs flawlessly with the iPhone 14 you bought last year."
  - **Location Context**: E.g., "IPX4 rating is excellent for Mumbai monsoons."
- **Variant Rescue**: Real-time nudges steering users away from high-return variants (e.g., "This runs small, switch to L").
- **Customer Experience Highlights**: "Expectations vs. Reality" data aggregated from reviews.
- **Return Simulator**: A widget that assures customers a "Full Refund" while showing judges the high-margin recovery path via "Amazon Renewed" or "Second Life".

### Phase 3: Return Flow & AI Recovery (Complete)
A complete 5-step return wizard at `/returns` demonstrating the full second-life journey:
- **Step 1: Order Selection** — Shows recent orders with delivery dates and order IDs.
- **Step 2: Return Reason + Smart Prevention Nudges** — 6 reason categories. Amazon-style prevention nudges appear contextually per product+reason combo (e.g., T-shirt + "Wrong Size" → "Exchange for Size L based on your profile"). Nudges educate, never block. The customer can always click "Continue with return".
- **Step 3: Photo Upload** — Drag-and-drop UI for uploading item photos for AI grading.
- **Step 4: AI Assessment** — Animated skeleton loader with 4 sequential analysis steps ("Detecting surface condition...", "Analyzing packaging integrity..."), followed by a detailed grading card (Condition Grade, AI Confidence %, detailed assessment points) and a Routing Decision card showing Second Life path + recovery economics.
- **Step 5: Confirmation + Green Credits** — A beautiful confirmation screen showing full refund, the item's Second Life Journey (visual pipeline), and Green Credits earned (CO₂ saved, credits, environmental impact).

### Phase 4: Seller Dashboard (Up Next)
Build a high-fidelity "Seller Central" analytics dashboard to prove that sellers save money and improve their listings through Project Insight data.

## Running the App
```bash
npm run dev
```
Navigate to `http://localhost:3000`. Click on any product to see the ML engine in action. Click "Returns & Orders" in the nav to demo the full return flow.

## Testing
```bash
npm test
```

## Key Demo Flows
1. **Homepage → Product Page**: Click any product, interact with size/color selectors, watch the Confidence Score dynamically recalculate with skeleton loader.
2. **Returns Flow**: Click "Returns & Orders" → Select an item → Choose a reason → See smart prevention nudge → Upload photo → Watch AI assessment animate → See routing + Green Credits.
