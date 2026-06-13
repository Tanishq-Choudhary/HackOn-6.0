"use client";

import { useState } from "react";
import Link from "next/link";
import { FiTrendingUp, FiTrendingDown, FiPackage, FiAlertCircle, FiCheckCircle, FiRefreshCw, FiAward, FiDollarSign } from "react-icons/fi";
import { products } from "@/data/products";

// Mock seller data
const kpiData = [
  { label: "Returns Prevented", value: "142", change: "+23%", trend: "up", icon: FiCheckCircle, color: "text-green-600", bg: "bg-green-50" },
  { label: "Green Credits Issued", value: "₹18,400", change: "+15%", trend: "up", icon: FiAward, color: "text-emerald-600", bg: "bg-emerald-50" },
  { label: "Items Rerouted", value: "89", change: "+31%", trend: "up", icon: FiRefreshCw, color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Est. CO₂ Saved", value: "2.4 tons", change: "+12%", trend: "up", icon: FiTrendingUp, color: "text-teal-600", bg: "bg-teal-50" },
];

const productHealthData = [
  { id: "prod-001", name: "boAt Airdopes 141", returnRate: 8, complaints: "Battery complaints", sentiment: 78, completeness: 85 },
  { id: "prod-002", name: "Allen Solly T-Shirt", returnRate: 35, complaints: "Runs small, color mismatch", sentiment: 55, completeness: 50 },
  { id: "prod-003", name: "Wipro LED Desk Lamp", returnRate: 12, complaints: "Assembly instructions unclear", sentiment: 72, completeness: 70 },
  { id: "prod-004", name: "Anouk Anarkali Kurta", returnRate: 45, complaints: "Sizes inconsistent, feels cheap", sentiment: 40, completeness: 35 },
  { id: "prod-005", name: "JBL Flip 6 Speaker", returnRate: 5, complaints: "Almost no issues", sentiment: 92, completeness: 95 },
];

const revenueRecommendations = [
  { product: "Allen Solly T-Shirt", action: "Add detailed sizing chart", impact: "-11% returns", priority: "High" },
  { product: "Anouk Anarkali Kurta", action: "Add lifestyle images", impact: "-7% returns", priority: "High" },
  { product: "Anouk Anarkali Kurta", action: "Update fabric description", impact: "-5% returns", priority: "Medium" },
  { product: "Wipro LED Desk Lamp", action: "Improve assembly guide", impact: "-4% returns", priority: "Medium" },
  { product: "boAt Airdopes 141", action: "Add battery life comparison", impact: "-2% returns", priority: "Low" },
];

const routingFeed = [
  { id: "RTE-001", product: "Allen Solly Tee", route: "Resell", confidence: 92, time: "2 min ago", grade: "Like New" },
  { id: "RTE-002", product: "Wipro Lamp", route: "Refurbish", confidence: 78, time: "15 min ago", grade: "Good" },
  { id: "RTE-003", product: "boAt Airdopes", route: "Recycle", confidence: 95, time: "1 hr ago", grade: "For Parts" },
  { id: "RTE-004", product: "Anouk Kurta", route: "Donate", confidence: 84, time: "2 hrs ago", grade: "Acceptable" },
  { id: "RTE-005", product: "JBL Flip 6", route: "Resell", confidence: 97, time: "3 hrs ago", grade: "Like New" },
];

function KPICard({ data }: { data: typeof kpiData[0] }) {
  const Icon = data.icon;
  return (
    <div className={`${data.bg} border border-gray-200 rounded-lg p-4`}>
      <div className="flex items-center justify-between mb-2">
        <Icon className={`text-xl ${data.color}`} />
        <span className="text-xs text-green-600 font-medium flex items-center gap-0.5">
          <FiTrendingUp className="text-xs" /> {data.change}
        </span>
      </div>
      <div className="text-2xl font-bold text-amz-dark">{data.value}</div>
      <div className="text-xs text-[#565959] mt-0.5">{data.label}</div>
    </div>
  );
}

function ReturnRateBar({ rate }: { rate: number }) {
  const color = rate > 30 ? "bg-red-500" : rate > 15 ? "bg-yellow-500" : "bg-green-500";
  return (
    <div className="flex items-center gap-2">
      <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${Math.min(rate, 100)}%` }} />
      </div>
      <span className={`text-xs font-medium ${rate > 30 ? "text-red-600" : rate > 15 ? "text-yellow-600" : "text-green-600"}`}>
        {rate}%
      </span>
    </div>
  );
}

export default function SellerDashboard() {
  const [activeTab, setActiveTab] = useState<"overview" | "products" | "routing">("overview");

  return (
    <div className="max-w-amz mx-auto px-4 py-6" id="seller-dashboard">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 mb-4 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl-amz font-bold text-amz-dark">Seller Central</h1>
            <span className="text-xxs bg-amz-orange text-white px-2 py-0.5 rounded font-medium">Project Insight</span>
          </div>
          <p className="text-sm-amz text-[#565959] mt-0.5">Return intelligence & sustainability dashboard</p>
        </div>
        <Link href="/" className="text-sm-amz text-amz-link hover:underline">← Back to Store</Link>
      </div>

      {/* Tabs */}
      <div className="bg-white mb-4">
        <div className="flex border-b border-gray-200">
          {(["overview", "products", "routing"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 text-sm-amz font-medium capitalize transition-colors ${activeTab === tab
                  ? "text-amz-orange border-b-2 border-amz-orange"
                  : "text-[#565959] hover:text-amz-dark"
                }`}
              id={`tab-${tab}`}
            >
              {tab === "overview" ? "Overview" : tab === "products" ? "Product Health" : "Routing Feed"}
            </button>
          ))}
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <div>
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6" id="kpi-cards">
            {kpiData.map((kpi) => (
              <KPICard key={kpi.label} data={kpi} />
            ))}
          </div>

          {/* Revenue Leakage */}
          <div className="bg-white p-6 mb-4" id="revenue-leakage">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl-amz font-bold text-amz-dark">Revenue Leakage</h3>
                <p className="text-xs-amz text-[#565959]">Estimated monthly value lost due to preventable returns</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-amz-red">₹38,400/mo</div>
                <span className="text-xxs text-[#565959]">Across all products</span>
              </div>
            </div>

            <h4 className="text-base-amz font-bold text-amz-dark mb-3 flex items-center gap-1">
              <FiAlertCircle className="text-amz-orange" /> AI Recommendations
            </h4>
            <div className="space-y-2">
              {revenueRecommendations.map((rec, i) => (
                <div key={i} className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded border border-gray-100">
                  <div className="flex-1">
                    <span className="text-sm-amz font-medium text-amz-dark">{rec.product}</span>
                    <span className="text-xs-amz text-[#565959] mx-2">—</span>
                    <span className="text-xs-amz text-[#565959]">{rec.action}</span>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className="text-xs font-bold text-amz-green">{rec.impact}</span>
                    <span className={`text-xxs px-2 py-0.5 rounded font-medium ${rec.priority === "High" ? "bg-red-100 text-red-700" :
                        rec.priority === "Medium" ? "bg-yellow-100 text-yellow-700" :
                          "bg-gray-100 text-gray-600"
                      }`}>
                      {rec.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Products Tab */}
      {activeTab === "products" && (
        <div className="bg-white p-6" id="product-health">
          <h3 className="text-xl-amz font-bold text-amz-dark mb-4">Product Health Overview</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm-amz">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-3 text-[#565959] font-medium">Product</th>
                  <th className="text-left py-3 px-3 text-[#565959] font-medium">Return Rate</th>
                  <th className="text-left py-3 px-3 text-[#565959] font-medium hidden sm:table-cell">Common Complaints</th>
                  <th className="text-left py-3 px-3 text-[#565959] font-medium">Sentiment</th>
                  <th className="text-left py-3 px-3 text-[#565959] font-medium hidden md:table-cell">Content Score</th>
                </tr>
              </thead>
              <tbody>
                {productHealthData.map((product) => (
                  <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-3">
                      <div className="font-medium text-amz-dark">{product.name}</div>
                      <div className="text-xxs text-[#565959]">{product.id}</div>
                    </td>
                    <td className="py-3 px-3">
                      <ReturnRateBar rate={product.returnRate} />
                    </td>
                    <td className="py-3 px-3 text-xs text-[#565959] hidden sm:table-cell max-w-[200px]">
                      {product.complaints}
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-1">
                        <div className={`w-2 h-2 rounded-full ${product.sentiment > 70 ? "bg-green-500" : product.sentiment > 50 ? "bg-yellow-500" : "bg-red-500"}`} />
                        <span className="text-xs">{product.sentiment}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 hidden md:table-cell">
                      <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-amz-link rounded-full" style={{ width: `${product.completeness}%` }} />
                      </div>
                      <span className="text-xxs text-[#565959]">{product.completeness}%</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Routing Tab */}
      {activeTab === "routing" && (
        <div className="bg-white p-6" id="routing-feed">
          <h3 className="text-xl-amz font-bold text-amz-dark mb-4">Recent Routing Decisions</h3>
          <div className="space-y-3">
            {routingFeed.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0">
                    <FiPackage className="text-xl text-[#565959]" />
                  </div>
                  <div>
                    <div className="text-sm-amz font-medium text-amz-dark">{item.product}</div>
                    <div className="text-xxs text-[#565959]">{item.id} · {item.time}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-xxs px-2 py-0.5 rounded border font-medium ${item.grade === "Like New" ? "bg-green-50 text-green-700 border-green-200" :
                      item.grade === "Good" ? "bg-yellow-50 text-yellow-700 border-yellow-200" :
                        item.grade === "Acceptable" ? "bg-orange-50 text-orange-700 border-orange-200" :
                          "bg-red-50 text-red-700 border-red-200"
                    }`}>
                    {item.grade}
                  </span>
                  <div className="text-right">
                    <div className="text-sm-amz font-bold text-amz-dark">{item.route}</div>
                    <div className="text-xxs text-amz-green">{item.confidence}% confidence</div>
                  </div>
                  <button className="text-xxs text-amz-link hover:underline border border-gray-200 rounded px-2 py-1">
                    Override
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
