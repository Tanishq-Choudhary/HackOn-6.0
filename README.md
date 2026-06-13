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
- **Return Simulator**: A brilliant widget that assures customers a "Full Refund" while showing judges the high-margin recovery path via "Amazon Renewed" or "Second Life".

### Phase 3: Seller Dashboard (Up Next)
We will build a high-fidelity "Seller Central" analytics dashboard to prove that sellers save money and improve their listings through Project Insight data.

## Running the App
```bash
npm run dev
```
Navigate to `http://localhost:3000`. Click on any product to see the ML engine in action.

## Testing
```bash
npm test
```
