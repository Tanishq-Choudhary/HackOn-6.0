"use client";

interface VariantRescueProps {
  productId: string;
  category: string;
  activeVariant: string;
  setActiveVariant: (v: string) => void;
  activeColor: string;
  setActiveColor: (c: string) => void;
}

const VARIANT_DATA: Record<string, any> = {
  "prod-001": {
    hasVariants: true,
    selectorType: "Edition",
    options: [
      { label: "default", display: "Bluetooth 5.3 (Latest)", available: true },
      { label: "Bluetooth 4.2 (Legacy)", display: "Bluetooth 4.2 (Legacy)", available: true },
    ],
    nudgeTitle: "Compatibility Warning:",
    nudgeMessage: "The older 4.2 edition may experience audio lag with modern smartphones like your iPhone 14. The 5.3 edition is recommended.",
    rescueAction: "Switch to 5.3 (Latest)",
    targetValue: "default",
  },
  "prod-002": {
    hasVariants: true,
    selectorType: "Clothing",
    options: [
      { label: "S", available: true },
      { label: "default", display: "M", available: true },
      { label: "L", available: true },
      { label: "XL", available: true },
      { label: "XXL", available: false },
    ],
    colors: [
      { label: "default", display: "Navy Blue", available: true },
      { label: "Black", display: "Black", available: true },
      { label: "White", display: "White", available: true },
    ],
    nudgeTitle: "Fit Recommendation:",
    nudgeMessage: "This item has an athletic cut. Based on your preferences, size L may be more comfortable.",
    rescueAction: "Switch to L",
    targetValue: "L",
  },
  "prod-003": {
    hasVariants: true,
    selectorType: "Lighting",
    options: [
      { label: "default", display: "Cool White (Study)", available: true },
      { label: "Warm White (Relax)", display: "Warm White (Relax)", available: true },
    ],
    nudgeTitle: "Ambiance Tip:",
    nudgeMessage: "Cool White is great for studying. Looking for bedside reading? Warm White is softer on the eyes.",
    rescueAction: "Switch to Warm White",
    targetValue: "Warm White (Relax)",
  },
  "prod-004": {
    hasVariants: true,
    selectorType: "Clothing",
    options: [
      { label: "S", available: true },
      { label: "default", display: "M", available: true },
      { label: "L", available: true },
      { label: "XL", available: true },
    ],
    colors: [
      { label: "default", display: "Maroon Floral", available: true },
      { label: "Navy Blue", display: "Navy Blue", available: true },
    ],
    nudgeTitle: "Fit Recommendation:",
    nudgeMessage: "This Anarkali runs slightly large on the waist. For a more fitted look, consider sizing down to S.",
    rescueAction: "Switch to S",
    targetValue: "S",
  },
};

export default function VariantRescue({ 
  productId, 
  activeVariant, 
  setActiveVariant,
  activeColor,
  setActiveColor
}: VariantRescueProps) {
  const variantInfo = VARIANT_DATA[productId];

  if (!variantInfo || !variantInfo.hasVariants) return null;

  return (
    <div className="space-y-3 mt-4 mb-4" id="variant-rescue">
      
      {/* Helpful Nudge (Hides if they've already selected the recommended variant) */}
      {variantInfo.nudgeMessage && activeVariant !== variantInfo.targetValue && (
        <div className="flex flex-col gap-1 text-sm-amz bg-[#FFF8E7] border border-[#F5DEB3] p-2.5 rounded-sm">
          <div>
            <span className="font-bold text-[#B8860B] mr-1">{variantInfo.nudgeTitle}</span>
            <span className="text-[#0F1111]">{variantInfo.nudgeMessage}</span>
          </div>
          {variantInfo.rescueAction && (
            <button 
              onClick={() => setActiveVariant(variantInfo.targetValue)}
              className="text-amz-link hover:text-amz-link-hover hover:underline text-xs-amz self-start font-bold mt-0.5"
            >
              {variantInfo.rescueAction}
            </button>
          )}
        </div>
      )}

      {/* Primary selection (Sizes or Lighting color) */}
      {variantInfo.options && (
        <div>
          <p className="text-sm-amz text-[#565959] mb-1">
            {variantInfo.selectorType === "Clothing" ? "Size" : "Variant"}: 
            <span className="font-bold text-[#0F1111] ml-1">
              {variantInfo.options.find((o: any) => o.label === activeVariant)?.display || activeVariant}
            </span>
          </p>
          <div className="flex flex-wrap gap-1.5">
            {variantInfo.options.map((opt: any) => (
              <button
                key={opt.label}
                disabled={!opt.available}
                onClick={() => setActiveVariant(opt.label)}
                className={`min-w-[40px] h-[32px] px-2 text-sm-amz rounded-sm border ${
                  activeVariant === opt.label
                    ? "border-amz-orange bg-[#FFF4E6] text-amz-dark font-bold shadow-[0_0_0_1px_#FF9900]"
                    : opt.available
                    ? "border-[#DDD] bg-white text-[#0F1111] hover:border-[#999] hover:bg-[#F7F8F8]"
                    : "border-[#EEE] bg-[#F7F7F7] text-[#CCC] cursor-not-allowed line-through"
                }`}
              >
                {opt.display || opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Secondary selection (Apparel Colors) */}
      {variantInfo.colors && (
        <div>
          <p className="text-sm-amz text-[#565959] mb-1 mt-2">
            Colour: 
            <span className="font-bold text-[#0F1111] ml-1">
              {variantInfo.colors.find((c: any) => c.label === activeColor)?.display || activeColor}
            </span>
          </p>
          <div className="flex flex-wrap gap-2">
            {variantInfo.colors.map((color: any) => (
              <button
                key={color.label}
                disabled={!color.available}
                onClick={() => setActiveColor(color.label)}
                className={`px-3 py-1 text-sm-amz rounded-sm border ${
                  activeColor === color.label
                    ? "border-amz-orange bg-[#FFF4E6] text-amz-dark font-medium shadow-[0_0_0_1px_#FF9900]"
                    : color.available
                    ? "border-[#DDD] bg-white text-[#0F1111] hover:border-[#999] hover:bg-[#F7F8F8]"
                    : "border-[#EEE] bg-[#F7F7F7] text-[#CCC] cursor-not-allowed"
                }`}
              >
                {color.display || color.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
