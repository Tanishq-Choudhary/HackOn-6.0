"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";
import {
  FiTrendingUp, FiTrendingDown, FiPackage, FiAlertCircle, FiCheckCircle,
  FiRefreshCw, FiDollarSign, FiChevronRight, FiChevronDown, FiEye,
  FiShield, FiBarChart2, FiArrowRight, FiInfo, FiExternalLink, FiCheck
} from "react-icons/fi";
import { HiOutlineLightBulb, HiOutlinePhotograph, HiOutlineScale } from "react-icons/hi";
import { FaLeaf, FaRecycle, FaExclamationTriangle } from "react-icons/fa";

// ═══════════════════════════════════════════════════════════════
// SELLER DASHBOARD DATA
// ═══════════════════════════════════════════════════════════════

// ── Financial KPIs ──
const FINANCIAL_KPIS = {
  totalOrders: 12847,
  totalReturns: 1926,
  returnRate: 15.0,
  estimatedMoneyLost: 284500,
  returnsPrevented: 342,
  revenueSaved: 89200,
  secondLifeRecovery: 142800,
  avgProcessingDays: 2.1,
};

// ── Per-Product Return Intelligence ──
const PRODUCT_RETURN_DATA = [
  {
    id: "prod-002",
    name: "Allen Solly Men's Regular Fit T-Shirt",
    image: "/images/products/prod-002.jpg",
    price: 499,
    unitsSold: 3240,
    unitsReturned: 1134,
    returnRate: 35.0,
    moneyLost: 56566,
    topReasons: [
      { reason: "Wrong Size", pct: 58, count: 657 },
      { reason: "Colour Mismatch", pct: 24, count: 272 },
      { reason: "Not as Described", pct: 12, count: 136 },
      { reason: "Changed Mind", pct: 6, count: 69 },
    ],
    insights: [
      {
        type: "critical" as const,
        icon: "📏",
        title: "Add Model Height & Body Measurements to Listing",
        detail: "58% of returns cite 'Wrong Size'. Your listing says 'Regular Fit' but 657 customers found it runs small. Adding model height (e.g., 'Model is 5'11\", wearing Size L') and a body measurement chart could eliminate ~380 returns/month.",
        impact: "Est. ₹18,962/mo saved",
        effort: "Low",
      },
      {
        type: "high" as const,
        icon: "🎨",
        title: "Add True-to-Life Colour Swatch Photos",
        detail: "24% of returns are colour mismatches. The 'Navy Blue' variant appears significantly darker in-person than on-screen. Add a photo showing the garment in natural daylight alongside a colour reference card.",
        impact: "Est. ₹13,574/mo saved",
        effort: "Low",
      },
      {
        type: "medium" as const,
        icon: "📐",
        title: "Update Description: Mention 'Athletic Cut'",
        detail: "Review analysis shows 412 customers used the word 'tight' in return reasons. Your listing says 'Regular Fit', but the actual cut is athletic/slim. Updating the description to 'Slim Athletic Fit' sets accurate expectations.",
        impact: "Est. ₹6,800/mo saved",
        effort: "Low",
      },
    ],
    sentiment: 55,
    contentScore: 42,
  },
  {
    id: "prod-004",
    name: "Anouk Women's Printed Anarkali Kurta",
    image: "/images/products/prod-004.jpg",
    price: 649,
    unitsSold: 2180,
    unitsReturned: 981,
    returnRate: 45.0,
    moneyLost: 63667,
    topReasons: [
      { reason: "Wrong Size", pct: 42, count: 412 },
      { reason: "Colour Mismatch", pct: 28, count: 275 },
      { reason: "Not as Described", pct: 20, count: 196 },
      { reason: "Defective", pct: 10, count: 98 },
    ],
    insights: [
      {
        type: "critical" as const,
        icon: "👗",
        title: "Add Garment Measurements Table (Bust, Waist, Length)",
        detail: "42% of returns are size-related. This Anarkali runs large — Size M fits like an L. Add an exact garment measurement table (not just S/M/L) so buyers can measure at home. Include a 'How to Measure' visual guide.",
        impact: "Est. ₹26,754/mo saved",
        effort: "Medium",
      },
      {
        type: "high" as const,
        icon: "📸",
        title: "Add Lifestyle Photos on Different Body Types",
        detail: "Customers cannot visualise the drape and fit from flat-lay images alone. Add photos of the Anarkali on models of different heights (5'2\" and 5'7\") to set realistic expectations. Current listing has only 2 product images.",
        impact: "Est. ₹12,870/mo saved",
        effort: "Medium",
      },
      {
        type: "medium" as const,
        icon: "🧵",
        title: "Clarify Fabric Feel — 'Lightweight Rayon' Not 'Premium'",
        detail: "196 returns cite 'Not as Described'. NLP analysis of return comments shows 'thin', 'see-through', and 'cheap fabric' appear 340+ times. Updating the listing to say 'Lightweight Rayon, ideal for summer' instead of 'Premium Fabric' aligns expectations.",
        impact: "Est. ₹8,400/mo saved",
        effort: "Low",
      },
    ],
    sentiment: 40,
    contentScore: 35,
  },
  {
    id: "prod-001",
    name: "boAt Airdopes 141 Bluetooth Earbuds",
    image: "/images/products/prod-001.webp",
    price: 1299,
    unitsSold: 4820,
    unitsReturned: 386,
    returnRate: 8.0,
    moneyLost: 50114,
    topReasons: [
      { reason: "Defective", pct: 35, count: 135 },
      { reason: "Not as Described", pct: 30, count: 116 },
      { reason: "Changed Mind", pct: 20, count: 77 },
      { reason: "Better Price", pct: 15, count: 58 },
    ],
    insights: [
      {
        type: "high" as const,
        icon: "📹",
        title: "Add Bluetooth Pairing Video for iPhone & Android",
        detail: "30% of 'Not as Described' returns mention connectivity issues. Most are from iPhone users (Bluetooth 5.1 has known pairing quirks with iOS 17+). A 30-second pairing tutorial video in the listing could prevent ~35 returns/month.",
        impact: "Est. ₹4,550/mo saved",
        effort: "Low",
      },
      {
        type: "medium" as const,
        icon: "🔋",
        title: "Add Comparison Table: boAt 141 vs 161 vs 171",
        detail: "58 returns say 'Found better price'. Customers are confused between boAt's SKU numbers. A comparison table (141 = 42hr battery, 161 = ANC, 171 = Spatial Audio) in the A+ Content helps them pick the right model upfront.",
        impact: "Est. ₹3,200/mo saved",
        effort: "Low",
      },
    ],
    sentiment: 78,
    contentScore: 72,
  },
  {
    id: "prod-003",
    name: "Wipro 10W LED Table Lamp",
    image: "/images/products/prod-003.jpg",
    price: 799,
    unitsSold: 1960,
    unitsReturned: 235,
    returnRate: 12.0,
    moneyLost: 18776,
    topReasons: [
      { reason: "Not as Described", pct: 45, count: 106 },
      { reason: "Defective", pct: 25, count: 59 },
      { reason: "Changed Mind", pct: 20, count: 47 },
      { reason: "Better Price", pct: 10, count: 23 },
    ],
    insights: [
      {
        type: "high" as const,
        icon: "💡",
        title: "Specify Colour Temperature: 'Cool White (6500K)' vs 'Warm White (3000K)'",
        detail: "45% of returns say 'Not as Described'. NLP analysis shows 'too bright', 'harsh light', and 'hurts eyes' appear frequently. Your listing doesn't mention colour temperature. Adding '6500K Cool White — ideal for studying' and offering a 3000K variant link would set clear expectations.",
        impact: "Est. ₹5,640/mo saved",
        effort: "Low",
      },
      {
        type: "medium" as const,
        icon: "📦",
        title: "Include Assembly Instructions Photo in Listing",
        detail: "59 returns cite the product is 'defective' but our Second Life grading shows 82% of these items are fully functional. Customers likely struggled with assembly. Adding a clear assembly diagram to the listing images prevents misidentification as defective.",
        impact: "Est. ₹3,870/mo saved",
        effort: "Low",
      },
    ],
    sentiment: 72,
    contentScore: 60,
  },
  {
    id: "prod-005",
    name: "JBL Flip 6 Portable Bluetooth Speaker",
    image: "/images/products/prod-005.webp",
    price: 8999,
    unitsSold: 1640,
    unitsReturned: 82,
    returnRate: 5.0,
    moneyLost: 73792,
    topReasons: [
      { reason: "Changed Mind", pct: 45, count: 37 },
      { reason: "Better Price", pct: 30, count: 25 },
      { reason: "Not as Described", pct: 15, count: 12 },
      { reason: "Defective", pct: 10, count: 8 },
    ],
    insights: [
      {
        type: "low" as const,
        icon: "🏷️",
        title: "Add '90-Day Price History' Badge to Listing",
        detail: "30% of returns cite 'Better Price'. This speaker was purchased at ₹8,999 during a 40% off sale. It's the lowest price in 90 days. Displaying price history context (like 'Lowest in 90 days') directly on the listing could reduce buyer's remorse.",
        impact: "Est. ₹2,250/mo saved",
        effort: "Low",
      },
      {
        type: "info" as const,
        icon: "✅",
        title: "Listing Performance: Excellent",
        detail: "Only 5% return rate — well below the Electronics category average of 12%. Content score is 95%. This listing is a model for best practices. Consider using it as a template for other product listings.",
        impact: "Benchmark listing",
        effort: "None",
      },
    ],
    sentiment: 92,
    contentScore: 95,
  },
];

// ── Second Life Routing Pipeline ──
const ROUTING_PIPELINE = [
  { route: "Amazon Renewed", count: 842, pct: 43.7, recovery: 68400, icon: "♻️", color: "#067D62" },
  { route: "Amazon Warehouse Deals", count: 524, pct: 27.2, recovery: 38200, icon: "📦", color: "#007185" },
  { route: "Donate to Charity", count: 298, pct: 15.5, recovery: 0, icon: "🤝", color: "#FF9900" },
  { route: "Certified Recycle", count: 186, pct: 9.7, recovery: 4200, icon: "🔄", color: "#565959" },
  { route: "Peer Exchange", count: 76, pct: 3.9, recovery: 12000, icon: "🔁", color: "#232F3E" },
];

// ── Recent Return Activity Feed ──
const RECENT_RETURNS = [
  { id: "RET-9847", product: "Allen Solly T-Shirt (Navy, M)", reason: "Wrong Size", grade: "Like New", route: "Amazon Renewed", recovery: "₹299", time: "3 min ago", prevented: false },
  { id: "RET-9846", product: "boAt Airdopes 141 (Black)", reason: "Defective", grade: "For Parts", route: "Certified Recycle", recovery: "₹0", time: "12 min ago", prevented: false },
  { id: "PRV-2041", product: "Anouk Anarkali Kurta (Maroon, L)", reason: "Wrong Size", grade: "—", route: "—", recovery: "₹649 saved", time: "18 min ago", prevented: true },
  { id: "RET-9845", product: "JBL Flip 6 (Black)", reason: "Changed Mind", grade: "Like New", route: "Amazon Renewed", recovery: "₹5,999", time: "45 min ago", prevented: false },
  { id: "PRV-2040", product: "Allen Solly T-Shirt (White, S)", reason: "Wrong Size", grade: "—", route: "—", recovery: "₹499 saved", time: "1 hr ago", prevented: true },
  { id: "RET-9844", product: "Wipro LED Lamp (Cool White)", reason: "Not as Described", grade: "Very Good", route: "Warehouse Deals", recovery: "₹499", time: "2 hrs ago", prevented: false },
  { id: "PRV-2039", product: "boAt Airdopes 141 (Blue)", reason: "Not as Described", grade: "—", route: "—", recovery: "₹1,299 saved", time: "2 hrs ago", prevented: true },
  { id: "RET-9843", product: "Anouk Anarkali Kurta (Navy, S)", reason: "Not as Described", grade: "Like New", route: "Second Life", recovery: "₹349", time: "3 hrs ago", prevented: false },
];

// ═══════════════════════════════════════════════════════════════
// COMPONENTS
// ═══════════════════════════════════════════════════════════════

function SellerNav() {
  return (
    <div className="bg-[#232F3E] text-white">
      <div className="max-w-[1500px] mx-auto px-4 flex flex-col sm:flex-row sm:items-center justify-between py-2 sm:py-0 sm:h-[50px] gap-3 sm:gap-0">
        <div className="flex flex-wrap items-center gap-2 sm:gap-6">
          <Link href="/" className="flex items-end gap-1 mt-1">
            <Image src="/images/logo.png" alt="Amazon Logo" width={85} height={26} className="object-contain" />
          </Link>
          <span className="hidden sm:inline text-white/40 text-lg font-light">|</span>
          <span className="text-sm font-medium tracking-wide">Seller Central</span>
          <span className="text-[10px] bg-amz-orange text-[#232F3E] px-1.5 py-0.5 rounded font-bold leading-none">PROJECT INSIGHT</span>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <Link href="/" className="text-white/70 hover:text-white transition-colors">← Back to Storefront</Link>
        </div>
      </div>
      {/* Sub-navigation */}
      <div className="bg-[#37475A] overflow-x-auto scrollbar-hide">
        <div className="max-w-[1500px] mx-auto px-4 flex items-center gap-1 h-[36px] text-xs text-white/80 min-w-max">
          <span className="px-3 py-1 bg-white/10 rounded-sm text-white font-medium">Return Intelligence</span>
          <span className="px-3 py-1 hover:bg-white/5 rounded-sm cursor-pointer transition-colors">Inventory</span>
          <span className="px-3 py-1 hover:bg-white/5 rounded-sm cursor-pointer transition-colors">Orders</span>
          <span className="px-3 py-1 hover:bg-white/5 rounded-sm cursor-pointer transition-colors">Advertising</span>
          <span className="px-3 py-1 hover:bg-white/5 rounded-sm cursor-pointer transition-colors">Reports</span>
        </div>
      </div>
    </div>
  );
}

function ContentScoreBar({ score }: { score: number }) {
  const color = score >= 80 ? "#067D62" : score >= 50 ? "#C7511F" : "#B12704";
  const label = score >= 80 ? "Strong" : score >= 50 ? "Needs Work" : "Critical";
  return (
    <div className="flex items-center gap-2">
      <div className="w-[80px] h-[6px] bg-[#E7E7E7] rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${score}%`, backgroundColor: color }} />
      </div>
      <span className="text-[11px] font-medium" style={{ color }}>{score}% {label}</span>
    </div>
  );
}

function InsightTypeLabel({ type }: { type: string }) {
  const styles: Record<string, string> = {
    critical: "bg-[#FFF0F0] text-[#B12704] border-[#FECACA]",
    high: "bg-[#FFF8E7] text-[#C7511F] border-[#F5DEB3]",
    medium: "bg-[#F0F7FF] text-[#007185] border-[#BDE0ED]",
    low: "bg-[#F7F8F8] text-[#565959] border-[#E7E7E7]",
    info: "bg-[#F0FAF0] text-[#067D62] border-[#D5EDDA]",
  };
  const labels: Record<string, string> = {
    critical: "Critical",
    high: "High Priority",
    medium: "Recommended",
    low: "Nice to Have",
    info: "Good Practice",
  };
  return (
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${styles[type] || styles.low}`}>
      {labels[type] || type}
    </span>
  );
}

// ═══════════════════════════════════════════════════════════════
// MAIN PAGE
// ═══════════════════════════════════════════════════════════════

export default function SellerDashboard() {
  const [expandedProduct, setExpandedProduct] = useState<string | null>("prod-002");
  const [activeSection, setActiveSection] = useState<"overview" | "insights" | "pipeline" | "activity">("overview");
  const [isLoading, setIsLoading] = useState(true);

  // Simulate API/ML processing delay
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // 1.5 seconds gives a realistic feel for ML data aggregation
    return () => clearTimeout(timer);
  }, [activeSection]);

  const sortedProducts = [...PRODUCT_RETURN_DATA].sort((a, b) => b.returnRate - a.returnRate);
  const totalInsights = PRODUCT_RETURN_DATA.reduce((acc, p) => acc + p.insights.length, 0);
  const criticalInsights = PRODUCT_RETURN_DATA.reduce((acc, p) => acc + p.insights.filter(i => i.type === "critical").length, 0);

  const handleDownloadReport = () => {
    const headers = ["Product ID", "Product Name", "Units Sold", "Units Returned", "Return Rate (%)", "Money Lost (INR)", "Content Score", "Top Reason"];
    const rows = PRODUCT_RETURN_DATA.map(p =>
      [
        p.id,
        `"${p.name}"`,
        p.unitsSold,
        p.unitsReturned,
        p.returnRate,
        p.moneyLost,
        p.contentScore,
        `"${p.topReasons[0]?.reason || 'N/A'}"`
      ].join(",")
    );

    const kpiSummary = [
      "FINANCIAL SUMMARY",
      `Total Orders,${FINANCIAL_KPIS.totalOrders}`,
      `Total Returns,${FINANCIAL_KPIS.totalReturns}`,
      `Est Money Lost,${FINANCIAL_KPIS.estimatedMoneyLost}`,
      `Revenue Saved,${FINANCIAL_KPIS.revenueSaved}`,
      `Second Life Recovery,${FINANCIAL_KPIS.secondLifeRecovery}`,
      "",
      "PRODUCT BREAKDOWN"
    ].join("\n");

    const csvContent = "data:text/csv;charset=utf-8," + kpiSummary + "\n" + headers.join(",") + "\n" + rows.join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `project_insight_returns_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // ── Skeletons ──
  const SkeletonKPIs = () => (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 animate-pulse">
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="bg-white border border-[#D5D9D9] rounded-sm p-4">
          <div className="w-1/2 h-3 bg-[#F0F2F2] mb-3 rounded"></div>
          <div className="w-2/3 h-6 bg-[#E3E6E6] mb-3 rounded"></div>
          <div className="w-3/4 h-2 bg-[#F0F2F2] rounded"></div>
        </div>
      ))}
    </div>
  );

  const SkeletonCards = () => (
    <div className="space-y-3 animate-pulse">
      {[1, 2, 3].map(i => (
        <div key={i} className="bg-white border border-[#D5D9D9] rounded-sm p-5 flex items-center gap-4">
          <div className="w-12 h-12 bg-[#F0F2F2] rounded"></div>
          <div className="flex-1 space-y-2">
            <div className="w-1/3 h-4 bg-[#E3E6E6] rounded"></div>
            <div className="w-1/4 h-3 bg-[#F0F2F2] rounded"></div>
          </div>
          <div className="w-16 h-6 bg-[#E3E6E6] rounded"></div>
        </div>
      ))}
    </div>
  );

  const LoadingOverlay = () => (
    <div className="py-12 flex flex-col items-center justify-center">
      <div className="w-8 h-8 border-4 border-[#007185] border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-sm font-bold text-[#0F1111]">
        {activeSection === "insights" ? "Generating NLP Listing Insights..." :
          activeSection === "pipeline" ? "Aggregating Second Life Pipeline Data..." :
            activeSection === "activity" ? "Connecting to Live Returns Feed..." :
              "Computing Financial Impact..."}
      </p>
      <p className="text-xs text-[#565959] mt-1">Querying Project Insight ML models</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#EAEDED]" id="seller-dashboard">
      <SellerNav />

      <div className="max-w-[1500px] mx-auto px-4 py-5">
        {/* ── Page Header ── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
          <div>
            <h1 className="text-[22px] font-normal text-[#0F1111]">Return Intelligence Dashboard</h1>
            <p className="text-xs text-[#565959] mt-0.5">Last updated: Just now · Showing data for last 30 days</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadReport}
              className="text-xs text-[#007185] hover:text-[#C7511F] hover:underline flex items-center gap-1"
            >
              <FiBarChart2 className="text-sm" /> Download Report
            </button>
          </div>
        </div>

        {/* ── Section Tabs (Seller Central style) ── */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1 scrollbar-hide">
          {([
            { key: "overview", label: "Financial Overview" },
            { key: "insights", label: "Listing Insights", count: totalInsights },
            { key: "pipeline", label: "Second Life Pipeline" },
            { key: "activity", label: "Live Activity" },
          ]).map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveSection(tab.key)}
              className={`px-5 py-2 text-sm-amz font-bold rounded-sm border transition-all whitespace-nowrap flex items-center ${activeSection === tab.key
                ? "bg-[#0F1111] text-white border-[#0F1111] shadow-md"
                : "bg-white text-[#565959] border-[#D5D9D9] hover:bg-[#F7F8F8] hover:text-[#0F1111] shadow-sm"
                }`}
            >
              {tab.label}
              {"count" in tab && tab.count && (
                <span className={`ml-2 px-1.5 py-[2px] rounded-full text-[10px] leading-none font-bold ${activeSection === tab.key ? "bg-[#E7E7E7] text-[#0F1111]" : "bg-[#B12704] text-white"
                  }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ── Content Area ── */}
        {isLoading ? (
          <div className="space-y-4">
            <LoadingOverlay />
            {activeSection === "overview" && <SkeletonKPIs />}
            {activeSection !== "overview" && <SkeletonCards />}
          </div>
        ) : (
          <>
            {/* ════════════════════════════════════════════ */}
            {/* SECTION: Financial Overview                 */}
            {/* ════════════════════════════════════════════ */}
            {activeSection === "overview" && (
              <div className="space-y-4">
                {/* KPI Row */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {/* Money Lost */}
                  <div className="bg-white border border-[#D5D9D9] rounded-sm p-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[#565959]">Estimated Revenue Lost</span>
                      <FiTrendingDown className="text-[#B12704]" />
                    </div>
                    <div className="text-2xl font-bold text-[#B12704]">₹{(FINANCIAL_KPIS.estimatedMoneyLost / 1000).toFixed(1)}K</div>
                    <div className="text-[11px] text-[#565959] mt-1">From {FINANCIAL_KPIS.totalReturns.toLocaleString()} returns this month</div>
                  </div>

                  {/* Revenue Saved */}
                  <div className="bg-white border border-[#D5D9D9] rounded-sm p-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[#565959]">Revenue Saved by Insight</span>
                      <FiTrendingUp className="text-[#067D62]" />
                    </div>
                    <div className="text-2xl font-bold text-[#067D62]">₹{(FINANCIAL_KPIS.revenueSaved / 1000).toFixed(1)}K</div>
                    <div className="text-[11px] text-[#565959] mt-1">{FINANCIAL_KPIS.returnsPrevented} returns prevented via smart nudges</div>
                  </div>

                  {/* Second Life Recovery */}
                  <div className="bg-white border border-[#D5D9D9] rounded-sm p-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[#565959]">Second Life Recovery</span>
                      <FaRecycle className="text-[#007185]" />
                    </div>
                    <div className="text-2xl font-bold text-[#007185]">₹{(FINANCIAL_KPIS.secondLifeRecovery / 1000).toFixed(1)}K</div>
                    <div className="text-[11px] text-[#565959] mt-1">Recovered from returned items via Renewed & Warehouse</div>
                  </div>

                  {/* Net Position */}
                  <div className="bg-white border border-[#D5D9D9] rounded-sm p-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[#565959]">Net Impact (Saved + Recovered)</span>
                      <FiShield className="text-amz-orange" />
                    </div>
                    <div className="text-2xl font-bold text-amz-orange">₹{((FINANCIAL_KPIS.revenueSaved + FINANCIAL_KPIS.secondLifeRecovery) / 1000).toFixed(0)}K</div>
                    <div className="text-[11px] text-[#067D62] font-medium mt-1">
                      {(((FINANCIAL_KPIS.revenueSaved + FINANCIAL_KPIS.secondLifeRecovery) / FINANCIAL_KPIS.estimatedMoneyLost) * 100).toFixed(0)}% of lost revenue offset
                    </div>
                  </div>
                </div>

                {/* Return Rate by Product — Visual Bar Chart */}
                <div className="bg-white border border-[#D5D9D9] rounded-sm">
                  <div className="px-5 py-3 border-b border-[#E7E7E7]">
                    <h3 className="text-sm font-bold text-[#0F1111]">Return Rate by Product</h3>
                    <p className="text-[11px] text-[#565959]">Products sorted by return rate — highest risk first</p>
                  </div>
                  <div className="p-5 space-y-3 overflow-x-auto">
                    <div className="min-w-[400px] space-y-3">
                      {sortedProducts.map(product => {
                        const barColor = product.returnRate > 30 ? "#B12704" : product.returnRate > 15 ? "#C7511F" : "#067D62";
                        return (
                          <div key={product.id} className="flex items-center gap-3">
                            <div className="w-[200px] text-xs text-[#0F1111] truncate flex-shrink-0">{product.name.split(" ").slice(0, 4).join(" ")}</div>
                            <div className="flex-1 h-[20px] bg-[#F0F2F2] rounded-sm overflow-hidden relative">
                              <div
                                className="h-full rounded-sm transition-all duration-500"
                                style={{ width: `${Math.min(product.returnRate * 2, 100)}%`, backgroundColor: barColor }}
                              />
                              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-[#0F1111]">
                                {product.returnRate}%
                              </span>
                            </div>
                            <div className="w-[100px] text-right text-xs text-[#B12704] font-medium flex-shrink-0">
                              -₹{(product.moneyLost / 1000).toFixed(1)}K lost
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div className="px-5 py-3 border-t border-[#E7E7E7] bg-[#FAFAFA]">
                    <p className="text-[11px] text-[#565959]">
                      <FiInfo className="inline mr-1" />
                      Category average return rate: Electronics 12% · Clothing 22% · Home & Kitchen 10%
                    </p>
                  </div>
                </div>

                {/* Quick Action Banner */}
                <div className="bg-[#FFF8E7] border border-[#F5DEB3] rounded-sm p-4 flex items-center gap-4">
                  <HiOutlineLightBulb className="text-2xl text-[#C7511F] flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-bold text-[#0F1111]">
                      {criticalInsights} critical listing improvement{criticalInsights !== 1 ? "s" : ""} found across your catalogue
                    </p>
                    <p className="text-xs text-[#565959] mt-0.5">
                      Implementing all {totalInsights} AI recommendations could save an estimated ₹{((FINANCIAL_KPIS.estimatedMoneyLost * 0.35) / 1000).toFixed(0)}K/month in preventable returns.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveSection("insights")}
                    className="bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-xs font-bold px-4 py-2 rounded-sm border border-[#FCD200] flex-shrink-0 transition-colors"
                  >
                    View All Insights →
                  </button>
                </div>
              </div>
            )}

            {/* ════════════════════════════════════════════ */}
            {/* SECTION: Listing Insights (The killer feature) */}
            {/* ════════════════════════════════════════════ */}
            {activeSection === "insights" && (
              <div className="space-y-3">
                {sortedProducts.map(product => {
                  const isExpanded = expandedProduct === product.id;
                  return (
                    <div key={product.id} className="bg-white border border-[#D5D9D9] rounded-sm overflow-hidden">
                      {/* Product Header (always visible) */}
                      <button
                        onClick={() => setExpandedProduct(isExpanded ? null : product.id)}
                        className="w-full flex items-center gap-4 px-5 py-3 hover:bg-[#FAFAFA] transition-colors text-left"
                      >
                        <div className="w-[50px] h-[50px] flex-shrink-0 bg-white border border-[#EEE] rounded-sm overflow-hidden flex items-center justify-center p-1">
                          <Image src={product.image} alt={product.name} width={42} height={42} className="object-contain" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-[#0F1111] truncate">{product.name}</span>
                            {product.returnRate > 30 && (
                              <span className="text-[10px] font-bold text-[#B12704] bg-[#FFF0F0] border border-[#FECACA] px-1.5 py-0.5 rounded flex-shrink-0">
                                ⚠ HIGH RETURN RATE
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-4 mt-0.5">
                            <span className="text-[11px] text-[#565959]">₹{product.price} · {product.unitsSold.toLocaleString()} sold</span>
                            <span className={`text-[11px] font-medium ${product.returnRate > 30 ? "text-[#B12704]" : product.returnRate > 15 ? "text-[#C7511F]" : "text-[#067D62]"}`}>
                              {product.returnRate}% return rate
                            </span>
                            <span className="text-[11px] text-[#565959]">Content: </span>
                            <ContentScoreBar score={product.contentScore} />
                          </div>
                        </div>
                        <div className="flex items-center gap-3 flex-shrink-0">
                          <div className="text-right">
                            <div className="text-sm font-bold text-[#B12704]">-₹{(product.moneyLost / 1000).toFixed(1)}K</div>
                            <div className="text-[10px] text-[#565959]">{product.insights.length} suggestion{product.insights.length !== 1 ? "s" : ""}</div>
                          </div>
                          {isExpanded ? <FiChevronDown className="text-[#565959]" /> : <FiChevronRight className="text-[#565959]" />}
                        </div>
                      </button>

                      {/* Expanded: Full Analysis */}
                      {isExpanded && (
                        <div className="border-t border-[#E7E7E7]">
                          {/* Top Return Reasons */}
                          <div className="px-5 py-4 bg-[#FAFAFA] border-b border-[#E7E7E7]">
                            <h4 className="text-xs font-bold text-[#0F1111] mb-3">TOP RETURN REASONS</h4>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                              {product.topReasons.map((r, i) => (
                                <div key={i} className="flex items-center gap-2">
                                  <div className="w-full">
                                    <div className="flex justify-between text-[11px] mb-1">
                                      <span className="text-[#0F1111] font-medium">{r.reason}</span>
                                      <span className="text-[#565959]">{r.pct}% ({r.count})</span>
                                    </div>
                                    <div className="w-full h-[4px] bg-[#E7E7E7] rounded-full overflow-hidden">
                                      <div
                                        className="h-full rounded-full"
                                        style={{
                                          width: `${r.pct}%`,
                                          backgroundColor: i === 0 ? "#B12704" : i === 1 ? "#C7511F" : "#565959"
                                        }}
                                      />
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Actionable Insights */}
                          <div className="px-5 py-4">
                            <h4 className="text-xs font-bold text-[#0F1111] mb-3 flex items-center gap-1.5">
                              <HiOutlineLightBulb className="text-amz-orange" />
                              AI-GENERATED LISTING IMPROVEMENTS
                            </h4>
                            <div className="space-y-3">
                              {product.insights.map((insight, i) => (
                                <div key={i} className="border border-[#E7E7E7] rounded-sm p-4 hover:border-[#D5D9D9] transition-colors">
                                  <div className="flex items-start gap-3">
                                    <span className="text-xl flex-shrink-0 mt-0.5">{insight.icon}</span>
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                                        <InsightTypeLabel type={insight.type} />
                                        <span className="text-sm font-bold text-[#0F1111]">{insight.title}</span>
                                      </div>
                                      <p className="text-xs text-[#565959] leading-relaxed mb-2">{insight.detail}</p>
                                      <div className="flex items-center gap-4">
                                        <span className="text-[11px] font-bold text-[#067D62]">{insight.impact}</span>
                                        <span className="text-[11px] text-[#565959]">Effort: {insight.effort}</span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* ════════════════════════════════════════════ */}
            {/* SECTION: Second Life Pipeline              */}
            {/* ════════════════════════════════════════════ */}
            {activeSection === "pipeline" && (
              <div className="space-y-4">
                {/* Pipeline Summary */}
                <div className="bg-white border border-[#D5D9D9] rounded-sm">
                  <div className="px-5 py-3 border-b border-[#E7E7E7]">
                    <h3 className="text-sm font-bold text-[#0F1111]">Where Do Returned Items Go?</h3>
                    <p className="text-[11px] text-[#565959]">AI-powered routing across {FINANCIAL_KPIS.totalReturns.toLocaleString()} returns this month</p>
                  </div>
                  <div className="p-5">
                    {/* Visual stacked bar */}
                    <div className="h-[40px] rounded-sm overflow-hidden flex mb-4">
                      {ROUTING_PIPELINE.map((r, i) => (
                        <div
                          key={i}
                          className="h-full flex items-center justify-center text-white text-[10px] font-bold transition-all hover:opacity-90"
                          style={{ width: `${r.pct}%`, backgroundColor: r.color }}
                          title={`${r.route}: ${r.pct}%`}
                        >
                          {r.pct > 8 && `${r.pct}%`}
                        </div>
                      ))}
                    </div>

                    {/* Route Details Table */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs">
                        <thead>
                          <tr className="border-b border-[#E7E7E7]">
                            <th className="text-left py-2 px-3 text-[#565959] font-medium">Route</th>
                            <th className="text-right py-2 px-3 text-[#565959] font-medium">Items</th>
                            <th className="text-right py-2 px-3 text-[#565959] font-medium">Share</th>
                            <th className="text-right py-2 px-3 text-[#565959] font-medium">Value Recovered</th>
                            <th className="text-right py-2 px-3 text-[#565959] font-medium">Avg Recovery Rate</th>
                          </tr>
                        </thead>
                        <tbody>
                          {ROUTING_PIPELINE.map((r, i) => (
                            <tr key={i} className="border-b border-[#F0F2F2] hover:bg-[#FAFAFA]">
                              <td className="py-3 px-3">
                                <div className="flex items-center gap-2">
                                  <span>{r.icon}</span>
                                  <span className="font-medium text-[#0F1111]">{r.route}</span>
                                </div>
                              </td>
                              <td className="text-right py-3 px-3 text-[#0F1111]">{r.count.toLocaleString()}</td>
                              <td className="text-right py-3 px-3 text-[#0F1111]">{r.pct}%</td>
                              <td className="text-right py-3 px-3 font-medium text-[#067D62]">
                                {r.recovery > 0 ? `₹${(r.recovery / 1000).toFixed(1)}K` : "—"}
                              </td>
                              <td className="text-right py-3 px-3 text-[#0F1111]">
                                {r.recovery > 0 ? `${((r.recovery / (r.count * 500)) * 100).toFixed(0)}%` : "Goodwill"}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot>
                          <tr className="bg-[#FAFAFA] font-bold">
                            <td className="py-3 px-3 text-[#0F1111]">Total</td>
                            <td className="text-right py-3 px-3 text-[#0F1111]">{ROUTING_PIPELINE.reduce((s, r) => s + r.count, 0).toLocaleString()}</td>
                            <td className="text-right py-3 px-3 text-[#0F1111]">100%</td>
                            <td className="text-right py-3 px-3 text-[#067D62]">₹{(ROUTING_PIPELINE.reduce((s, r) => s + r.recovery, 0) / 1000).toFixed(1)}K</td>
                            <td></td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Sustainability Impact */}
                <div className="bg-white border border-[#D5D9D9] rounded-sm">
                  <div className="px-5 py-3 border-b border-[#E7E7E7]">
                    <h3 className="text-sm font-bold text-[#067D62] flex items-center gap-1.5"><FaLeaf /> Sustainability Impact</h3>
                  </div>
                  <div className="p-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="text-center p-3 bg-[#F0FAF0] rounded-sm border border-[#D5EDDA]">
                      <div className="text-2xl font-bold text-[#067D62]">1,740</div>
                      <div className="text-[11px] text-[#565959] mt-0.5">Items diverted from landfill</div>
                    </div>
                    <div className="text-center p-3 bg-[#F0FAF0] rounded-sm border border-[#D5EDDA]">
                      <div className="text-2xl font-bold text-[#067D62]">2.4 tons</div>
                      <div className="text-[11px] text-[#565959] mt-0.5">CO₂ emissions saved</div>
                    </div>
                    <div className="text-center p-3 bg-[#F0FAF0] rounded-sm border border-[#D5EDDA]">
                      <div className="text-2xl font-bold text-[#067D62]">89%</div>
                      <div className="text-[11px] text-[#565959] mt-0.5">Items given second life</div>
                    </div>
                    <div className="text-center p-3 bg-[#F0FAF0] rounded-sm border border-[#D5EDDA]">
                      <div className="text-2xl font-bold text-[#067D62]">4,200+</div>
                      <div className="text-[11px] text-[#565959] mt-0.5">Green Credits awarded to customers</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ════════════════════════════════════════════ */}
            {/* SECTION: Live Activity Feed                */}
            {/* ════════════════════════════════════════════ */}
            {activeSection === "activity" && (
              <div className="bg-white border border-[#D5D9D9] rounded-sm">
                <div className="px-5 py-3 border-b border-[#E7E7E7] flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[#0F1111]">Live Return Activity</h3>
                    <p className="text-[11px] text-[#565959]">Real-time feed of returns and prevention events</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#067D62]">
                    <div className="w-2 h-2 rounded-full bg-[#067D62] animate-pulse" />
                    Live
                  </div>
                </div>
                <div className="divide-y divide-[#F0F2F2]">
                  {RECENT_RETURNS.map((item, i) => (
                    <div key={i} className={`flex items-center gap-4 px-5 py-3 ${item.prevented ? "bg-[#F0FAF0]/50" : "hover:bg-[#FAFAFA]"} transition-colors`}>
                      {/* Icon */}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${item.prevented
                        ? "bg-[#067D62]/10"
                        : item.grade === "For Parts" ? "bg-[#FFF0F0]"
                          : "bg-[#F0F2F2]"
                        }`}>
                        {item.prevented ? (
                          <FiShield className="text-[#067D62] text-sm" />
                        ) : (
                          <FiPackage className="text-[#565959] text-sm" />
                        )}
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-[#0F1111]">{item.product}</span>
                          {item.prevented && (
                            <span className="text-[10px] font-bold text-[#067D62] bg-[#F0FAF0] border border-[#D5EDDA] px-1.5 py-0.5 rounded">
                              PREVENTED
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-[#565959] mt-0.5">
                          {item.prevented
                            ? `Customer was nudged away from returning — Reason: ${item.reason}`
                            : `${item.reason} → Graded: ${item.grade} → Routed: ${item.route}`
                          }
                        </div>
                      </div>

                      {/* Recovery / ID */}
                      <div className="text-right flex-shrink-0">
                        <div className={`text-xs font-bold ${item.prevented ? "text-[#067D62]" : "text-[#0F1111]"}`}>
                          {item.recovery}
                        </div>
                        <div className="text-[10px] text-[#565959]">{item.id} · {item.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
