"use client";

import { useState } from "react";
import { FiChevronRight, FiChevronDown, FiRefreshCcw } from "react-icons/fi";

const ROUTING_SCENARIOS: Record<string, any> = {
  "prod-001": {
    action: "Amazon Renewed (Resale)",
    refund: "₹1,299 (Full Refund)",
    recovery: "₹799 (High Margin Recovery)",
    impact: "Saved from e-waste landfill",
  },
  "prod-002": {
    action: "Amazon Second Life",
    refund: "₹499 (Full Refund)",
    recovery: "₹299 (Recovered Value)", // Matches Second Life Alternative exactly!
    impact: "Extended garment life by 2+ years",
  },
  "prod-003": {
    action: "Amazon Warehouse Deals",
    refund: "₹799 (Full Refund)",
    recovery: "₹499 (Recovered Value)",
    impact: "Re-entered local circular economy",
  },
  "prod-004": {
    action: "Premium Open-Box Resale",
    refund: "₹649 (Full Refund)",
    recovery: "₹349 (High Margin Recovery)",
    impact: "Kept premium materials in circulation",
  },
  "prod-005": {
    action: "Amazon Renewed (Certified)",
    refund: "₹8,999 (Full Refund)",
    recovery: "₹5,999 (High Margin Recovery)",
    impact: "Maximised product lifecycle",
  }
};

export default function ReturnSimulator({ productId }: { productId: string }) {
  const [open, setOpen] = useState(false);
  const scenario = ROUTING_SCENARIOS[productId] || ROUTING_SCENARIOS["prod-001"];

  return (
    <div className="mt-4 border-t border-[#EEE] pt-3" id="return-simulator">
      <button 
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-left group"
      >
        <span className="text-xs-amz font-bold text-[#007185] group-hover:text-[#C7511F] group-hover:underline flex items-center gap-1">
          <FiRefreshCcw />
          Return Simulator (Beta)
        </span>
        {open ? <FiChevronDown className="text-[#565959]" /> : <FiChevronRight className="text-[#565959]" />}
      </button>

      {open && (
        <div className="mt-3 bg-[#F0FAF0] border border-[#D5EDDA] p-3 rounded-sm">
          <p className="text-xxs text-[#0F1111] font-bold mb-2">If this item is returned:</p>
          
          <div className="flex items-start gap-2 text-xs-amz mb-1.5">
            <span className="mt-0.5">📦</span>
            <div>
              <span className="font-bold">Next Route:</span> {scenario.action}
            </div>
          </div>
          
          <div className="flex items-start gap-2 text-xs-amz mb-1.5">
            <span className="mt-0.5">💳</span>
            <div>
              <span className="font-bold">Customer:</span> {scenario.refund}
            </div>
          </div>

          <div className="flex items-start gap-2 text-xs-amz mb-1.5">
            <span className="mt-0.5">💰</span>
            <div>
              <span className="font-bold">Amazon:</span> {scenario.recovery}
            </div>
          </div>
          
          <div className="flex items-start gap-2 text-xs-amz">
            <span className="mt-0.5">🌍</span>
            <div>
              <span className="font-bold">Impact:</span> {scenario.impact}
            </div>
          </div>

          <p className="text-[10px] text-[#565959] mt-3 italic text-center">
            We use predictive routing to find the most sustainable and profitable second life.
          </p>
        </div>
      )}
    </div>
  );
}
