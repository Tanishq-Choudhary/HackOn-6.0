export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  images?: string[];
  prime: boolean;
  deliveryDate: string;
  confidenceScore: number;
  seller: string;
  badge?: string;
  deal?: boolean;
  dealPercent?: number;
  description?: string;
  isSecondLife?: boolean;
  conditionGrade?: string;
  sustainabilitySavings?: number;
}

// Use the 5 seeded API products, repeated/varied across sections
export const products: Product[] = [
  {
    id: "prod-001",
    name: "boAt Airdopes 141 Bluetooth Truly Wireless in Ear Earbuds with 42H Playtime, Beast Mode(Low Latency), ENx Tech, ASAP Charge, IWP, IPX4 Water Resistance, Smooth Touch Controls",
    category: "Electronics",
    price: 1299,
    originalPrice: 4490,
    rating: 4.1,
    reviewCount: 42584,
    image: "/images/products/prod-001.webp",
    prime: true,
    deliveryDate: "Tomorrow",
    confidenceScore: 92,
    seller: "Boat India",
    badge: "Amazon's Choice",
    deal: true,
    dealPercent: 71,
    description: "Experience immersive audio with boAt Airdopes 141 featuring 42H playtime and ENx technology."
  },
  {
    id: "prod-002",
    name: "Allen Solly Men's Regular Fit T-Shirt — Cotton Blend, Crew Neck, Solid Colour, Short Sleeve Casual Tee",
    category: "Clothing",
    price: 499,
    originalPrice: 1199,
    rating: 3.9,
    reviewCount: 18234,
    image: "/images/products/prod-002.jpg",
    prime: true,
    deliveryDate: "Tomorrow",
    confidenceScore: 65,
    seller: "Allen Solly Official",
    deal: true,
    dealPercent: 58,
    description: "Classic cotton blend t-shirt from Allen Solly with a comfortable regular fit."
  },
  {
    id: "prod-003",
    name: "Wipro 10W LED Table Lamp | 3 Grade Brightness | Flexible Gooseneck | USB Charging | Eye Care Technology | Study & Work Desk Lamp",
    category: "Home",
    price: 799,
    originalPrice: 1499,
    rating: 4.3,
    reviewCount: 8923,
    image: "/images/products/prod-003.jpg",
    prime: true,
    deliveryDate: "Tomorrow",
    confidenceScore: 88,
    seller: "Wipro Lighting",
    badge: "Best Seller",
    description: "Energy-efficient LED desk lamp with adjustable brightness and flexible design."
  },
  {
    id: "prod-004",
    name: "Anouk Women's Printed Anarkali Kurta — Rayon, Floral Print, A-Line, Festive & Casual Wear Kurta Set",
    category: "Clothing",
    price: 649,
    originalPrice: 2999,
    rating: 3.6,
    reviewCount: 12456,
    image: "/images/products/prod-004.jpg",
    prime: true,
    deliveryDate: "Day after tomorrow",
    confidenceScore: 55,
    seller: "Anouk Fashion",
    deal: true,
    dealPercent: 78,
    description: "Beautiful printed Anarkali kurta in comfortable rayon fabric, perfect for festive occasions."
  },
  {
    id: "prod-005",
    name: "JBL Flip 6 Wireless Portable Bluetooth Speaker Pro Sound, Upto 12 Hours Playtime, IP67 Water & Dustproof, PartyBoost, Speaker for Home, Outdoor and Travel",
    category: "Electronics",
    price: 8999,
    originalPrice: 14999,
    rating: 4.5,
    reviewCount: 32156,
    image: "/images/products/prod-005.webp",
    prime: true,
    deliveryDate: "Tomorrow",
    confidenceScore: 95,
    seller: "JBL Official Store",
    badge: "Amazon's Choice",
    deal: true,
    dealPercent: 40,
    description: "Powerful portable speaker with JBL Pro Sound, waterproof design, and long battery life."
  },
];

// Second Life / Refurbished products (reuse same product IDs with second life attributes)
export const secondLifeProducts: Product[] = [
  {
    id: "prod-001",
    name: "boAt Airdopes 141 Bluetooth Truly Wireless Earbuds — Renewed",
    category: "Electronics",
    price: 799,
    originalPrice: 1299,
    rating: 4.0,
    reviewCount: 1247,
    image: "/images/products/prod-001.webp",
    prime: true,
    deliveryDate: "2-3 days",
    confidenceScore: 94,
    seller: "Amazon Renewed",
    isSecondLife: true,
    conditionGrade: "Like New",
    sustainabilitySavings: 38,
    description: "Certified refurbished — tested and verified to work like new."
  },
  {
    id: "prod-003",
    name: "Wipro 10W LED Table Lamp — Certified Refurbished",
    category: "Home",
    price: 499,
    originalPrice: 799,
    rating: 4.1,
    reviewCount: 342,
    image: "/images/products/prod-003.jpg",
    prime: true,
    deliveryDate: "2-3 days",
    confidenceScore: 91,
    seller: "Amazon Renewed",
    isSecondLife: true,
    conditionGrade: "Very Good",
    sustainabilitySavings: 37,
    description: "Professionally inspected and cleaned. Minor packaging wear."
  },
  {
    id: "prod-005",
    name: "JBL Flip 6 Portable Bluetooth Speaker — Renewed",
    category: "Electronics",
    price: 5999,
    originalPrice: 8999,
    rating: 4.3,
    reviewCount: 876,
    image: "/images/products/prod-005.webp",
    prime: true,
    deliveryDate: "2-3 days",
    confidenceScore: 93,
    seller: "Amazon Renewed",
    isSecondLife: true,
    conditionGrade: "Like New",
    sustainabilitySavings: 33,
    description: "Certified refurbished with full warranty. Sounds as good as new."
  },
  {
    id: "prod-002",
    name: "Allen Solly Men's Regular Fit T-Shirt — Open Box",
    category: "Clothing",
    price: 299,
    originalPrice: 499,
    rating: 3.8,
    reviewCount: 215,
    image: "/images/products/prod-002.jpg",
    prime: false,
    deliveryDate: "3-4 days",
    confidenceScore: 89,
    seller: "Amazon Renewed",
    isSecondLife: true,
    conditionGrade: "Like New",
    sustainabilitySavings: 40,
    description: "Opened but never worn. Tags still attached."
  },
  {
    id: "prod-004",
    name: "Anouk Women's Anarkali Kurta — Second Life Pick",
    category: "Clothing",
    price: 349,
    originalPrice: 649,
    rating: 3.5,
    reviewCount: 156,
    image: "/images/products/prod-004.jpg",
    prime: false,
    deliveryDate: "3-4 days",
    confidenceScore: 86,
    seller: "Amazon Renewed",
    isSecondLife: true,
    conditionGrade: "Good",
    sustainabilitySavings: 46,
    description: "Returned unused. Inspected and verified by Amazon."
  },
];

// Deals — reuse main products with deal flag
export const dealProducts = products.filter(p => p.deal);

// Category sections for homepage grid
export const electronicsProducts = products.filter(p => p.category === "Electronics");
export const clothingProducts = products.filter(p => p.category === "Clothing");
