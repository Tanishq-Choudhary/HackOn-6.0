"use client";

import { useEffect, useState } from "react";

interface InsightData {
  reasons: [string, number][];
  expectations: { exp: string, real: string }[];
}

const HARDCODED_INSIGHTS: Record<string, InsightData> = {
  "prod-001": {
    reasons: [
      ["Battery/Charging", 40],
      ["Fit/Comfort in ear", 35],
      ["Sound Preferences", 25]
    ],
    expectations: [
      { exp: "Bass-heavy sound", real: "Balanced sound signature" },
      { exp: "Case fits in tiny pocket", real: "Case is slightly bulky" }
    ]
  },
  "prod-002": {
    reasons: [
      ["Sizing Issue (Too Tight)", 55],
      ["Color differs slightly", 25],
      ["Fabric feel", 20]
    ],
    expectations: [
      { exp: "Standard relaxed fit", real: "Athletic, slim cut" },
      { exp: "Bright Navy Blue", real: "Slightly muted/dark navy" }
    ]
  },
  "prod-003": {
    reasons: [
      ["Base takes up desk space", 45],
      ["Wanted warmer light", 35],
      ["Neck flexibility", 20]
    ],
    expectations: [
      { exp: "Tiny footprint", real: "15cm diameter base for stability" },
      { exp: "Yellowish light", real: "Crisp white light (Cool White)" }
    ]
  },
  "prod-004": {
    reasons: [
      ["Size too large", 50],
      ["Fabric care difficulty", 30],
      ["Length of Anarkali", 20]
    ],
    expectations: [
      { exp: "Machine washable", real: "Requires gentle/hand wash" },
      { exp: "Standard sizing", real: "Runs slightly large on waist" }
    ]
  },
  "prod-005": {
    reasons: [
      ["Heavier than expected", 60],
      ["Bass too strong for apartment", 25],
      ["Connectivity preferences", 15]
    ],
    expectations: [
      { exp: "Ultralight for backpacking", real: "Substantial build (550g)" },
      { exp: "Standard volume", real: "Extremely loud/powerful bass" }
    ]
  }
};

export default function ReturnInsights({ productId }: { productId: string }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, [productId]);

  const data = HARDCODED_INSIGHTS[productId] || HARDCODED_INSIGHTS["prod-001"];

  if (loading) {
    return (
      <div className="mt-6 pt-5 border-t border-[#E7E7E7]">
        <div className="w-64 h-6 bg-[#EEE] rounded-sm mb-4 skeleton-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-40 bg-[#EEE] rounded-sm skeleton-pulse" />
          <div className="h-40 bg-[#EEE] rounded-sm skeleton-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6 pt-5 border-t border-[#E7E7E7]" id="return-insights">
      <h2 className="text-lg-amz font-bold text-[#C7511F] mb-3">
        Customer Experience Highlights <span className="text-sm font-normal text-[#565959] ml-1">Beta</span>
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Expectation vs Reality Summary */}
        <div>
          <h3 className="text-sm-amz font-bold text-[#0F1111] mb-2">Expectation vs. Reality</h3>
          <div className="border border-[#DDD] rounded-sm overflow-hidden text-sm-amz">
            <div className="grid grid-cols-2 bg-[#F7F8F8] font-bold border-b border-[#DDD]">
              <div className="p-2 border-r border-[#DDD]">Customer Expected</div>
              <div className="p-2">Product Reality</div>
            </div>
            {data.expectations.map((item, i) => (
              <div key={i} className="grid grid-cols-2 border-b border-[#EEE] last:border-0 bg-white">
                <div className="p-2 border-r border-[#EEE] text-[#565959]">{item.exp}</div>
                <div className="p-2 text-[#0F1111] font-medium">{item.real}</div>
              </div>
            ))}
          </div>
          <p className="text-xxs text-[#565959] mt-1.5 italic">
            Aggregated from post-purchase feedback to help you buy with confidence.
          </p>
        </div>

        {/* Common Feedback Areas Histogram */}
        <div>
          <h3 className="text-sm-amz font-bold text-[#0F1111] mb-2">Top Areas of Feedback</h3>
          <div className="space-y-2">
            {data.reasons.map(([reason, pct]) => (
              <div key={reason} className="flex items-center text-sm-amz">
                <span className="w-40 text-amz-link hover:text-amz-link-hover hover:underline cursor-pointer truncate mr-2">
                  {reason}
                </span>
                <div className="flex-1 h-4 bg-[#F0F2F2] rounded-sm overflow-hidden border border-[#DDD]">
                  <div
                    className="h-full bg-[#FFA41C] border-r border-[#a88734]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
