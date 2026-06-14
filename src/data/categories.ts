export interface Banner {
  id: string;
  image: string;
  alt: string;
  link: string;
}

export const banners: Banner[] = [
  {
    id: "banner-1",
    image: "/images/banners/banner-1.jpg",
    alt: "Up to 45% off — Home Appliances",
    link: "/",
  },
  {
    id: "banner-2",
    image: "/images/banners/banner-2.jpg",
    alt: "Electronics Festival — Up to 60% off",
    link: "/",
  },
  {
    id: "banner-3",
    image: "/images/banners/banner-3.jpg",
    alt: "Fashion Sale — Starting ₹299",
    link: "/",
  },
  {
    id: "banner-4",
    image: "/images/banners/banner-2.jpg",
    alt: "Second Life Commerce — Sustainable Shopping",
    link: "/",
  },
];

export interface CategoryCard {
  title: string;
  items: {
    name: string;
    image: string;
    link: string;
  }[];
  seeMoreLink: string;
}

export const categoryCards: CategoryCard[] = [
  {
    title: "Pick up where you left off",
    items: [
      { name: "Wireless Earbuds", image: "/images/products/prod-001.webp", link: "/product/prod-001" },
      { name: "Men's T-Shirt", image: "/images/products/prod-002.jpg", link: "/product/prod-002" },
      { name: "LED Desk Lamp", image: "/images/products/prod-003.jpg", link: "/product/prod-003" },
      { name: "Bluetooth Speaker", image: "/images/products/prod-005.webp", link: "/product/prod-005" },
    ],
    seeMoreLink: "/",
  },
  {
    title: "Continue shopping deals",
    items: [
      { name: "Earbuds Deal", image: "/images/products/prod-001.webp", link: "/product/prod-001" },
      { name: "Kurta Set", image: "/images/products/prod-004.jpg", link: "/product/prod-004" },
      { name: "Speaker Deal", image: "/images/products/prod-005.webp", link: "/product/prod-005" },
      { name: "T-Shirt Deal", image: "/images/products/prod-002.jpg", link: "/product/prod-002" },
    ],
    seeMoreLink: "/",
  },
  {
    title: "Keep shopping for",
    items: [
      { name: "Desk Lamp", image: "/images/products/prod-003.jpg", link: "/product/prod-003" },
      { name: "Portable Speaker", image: "/images/products/prod-005.webp", link: "/product/prod-005" },
      { name: "Casual Tee", image: "/images/products/prod-002.jpg", link: "/product/prod-002" },
      { name: "Anarkali Kurta", image: "/images/products/prod-004.jpg", link: "/product/prod-004" },
    ],
    seeMoreLink: "/",
  },
  {
    title: "Recommended for you",
    items: [
      { name: "JBL Flip 6", image: "/images/products/prod-005.webp", link: "/product/prod-005" },
      { name: "boAt Airdopes", image: "/images/products/prod-001.webp", link: "/product/prod-001" },
      { name: "Allen Solly Tee", image: "/images/products/prod-002.jpg", link: "/product/prod-002" },
      { name: "Wipro Lamp", image: "/images/products/prod-003.jpg", link: "/product/prod-003" },
    ],
    seeMoreLink: "/",
  },
];

export const navCategories = [
  "Electronics",
  "Mobiles & Accessories",
  "Laptops & Accessories",
  "TV & Home Entertainment",
  "Audio",
  "Cameras",
  "Computer Peripherals",
  "Smart Technology",
  "Musical Instruments",
  "Office & Stationery",
];

export const subNavLinks = [
  { label: "All", href: "/", icon: "menu" },
  { label: "Fresh", href: "/", highlight: false },
  { label: "MX Player", href: "/", highlight: false },
  { label: "Sell", href: "/", highlight: false },
  { label: "Gift Cards", href: "/", highlight: false },
  { label: "Amazon Pay", href: "/", highlight: false },
  { label: "Gift Ideas", href: "/", highlight: false },
  { label: "Buy Again", href: "/", highlight: false },
  { label: "AmazonBasics", href: "/", highlight: false },
  { label: "Coupons", href: "/", highlight: false },
  { label: "Subscribe & Save", href: "/", highlight: false },
  { label: "Prime", href: "/", highlight: false },
  { label: "Health, Household & Personal Care", href: "/", highlight: false },
  { label: "Home Improvement", href: "/", highlight: false },
  { label: "Today's Deals", href: "/", highlight: false },
  { label: "Seller Dashboard", href: "/seller", highlight: true },
];
