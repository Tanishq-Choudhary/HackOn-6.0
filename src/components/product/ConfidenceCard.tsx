"use client";

import { useEffect, useState } from "react";
import { HiShieldCheck, HiOutlineLocationMarker } from "react-icons/hi";
import { FiCheckCircle, FiInfo, FiChevronDown, FiChevronUp, FiSmartphone, FiClock, FiUser } from "react-icons/fi";
import { FaLightbulb, FaRuler, FaCheck } from "react-icons/fa";

interface Intervention {
  icon: JSX.Element;
  message: string;
}

interface ConfidenceData {
  score: number;
  label: string;
  theme: "green" | "yellow";
  interventions: Intervention[];
}

// Dynamic prediction engine injecting extreme personalization
function getConfidencePrediction(productId: string, variant: string, color: string): ConfidenceData {
  const safeVariant = variant || "default";
  const safeColor = color || "default";

  if (productId === "prod-002") { // T-Shirt
    let score = 100;
    let interventions: Intervention[] = [];

    interventions.push({ icon: <FiUser className="text-amz-link" />, message: "Buying for yourself? Your profile indicates you typically wear Size L." });

    // Size ML Logic (Compared against user profile Size L)
    if (safeVariant === "M" || safeVariant === "default") {
      score -= 25;
      interventions.push({ icon: <FaRuler className="text-amz-orange" />, message: "You selected M. This t-shirt has an athletic cut, so M will likely be uncomfortably tight for you." });
    } else if (safeVariant === "L") {
      interventions.push({ icon: <FiCheckCircle className="text-amz-green" />, message: "Great choice! Size L matches your usual profile and accounts for the athletic cut perfectly." });
    } else if (safeVariant === "S") {
      score -= 35;
      interventions.push({ icon: <FaRuler className="text-amz-orange" />, message: "You selected S. This will be far too tight compared to your usual Size L." });
    } else if (safeVariant === "XL") {
      score -= 15;
      interventions.push({ icon: <FaRuler className="text-amz-orange" />, message: "You selected XL. This will be a very loose, relaxed fit." });
    }

    // Color ML Logic
    if (safeColor === "Navy Blue" || safeColor === "default") {
      score -= 10;
      interventions.push({ icon: <FiInfo className="text-[#565959]" />, message: "Color note: The 'Navy Blue' dye batch appears slightly muted/darker in person." });
    } else if (safeColor === "White") {
      interventions.push({ icon: <FiCheckCircle className="text-amz-green" />, message: "White has a 0% color-mismatch return rate." });
    } else if (safeColor === "Black") {
      score -= 2;
      interventions.push({ icon: <FiCheckCircle className="text-amz-green" />, message: "Black is highly rated for minimal fading over multiple washes." });
    }

    const theme = score >= 85 ? "green" : "yellow";
    const label = score >= 90 ? "Perfect profile match" : score >= 75 ? "Minor risk detected" : "Fit risk detected";
    return { score, label, theme, interventions };
  }

  if (productId === "prod-004") { // Kurta
    let score = 100;
    let interventions: Intervention[] = [];

    interventions.push({ icon: <FiUser className="text-amz-link" />, message: "Your profile: You usually purchase Size M." });

    // Size ML Logic (Compared against user profile Size M)
    if (safeVariant === "M" || safeVariant === "default") {
      score -= 15;
      interventions.push({ icon: <FaRuler className="text-amz-orange" />, message: "You selected M. This Anarkali runs large, so an M will feel very loose. Size down to S for your usual fit." });
    } else if (safeVariant === "S") {
      interventions.push({ icon: <FiCheckCircle className="text-amz-green" />, message: "Great choice! This Anarkali runs large, so picking S will perfectly match your usual Size M fit." });
    } else if (safeVariant === "L" || safeVariant === "XL") {
      score -= 25;
      interventions.push({ icon: <FaRuler className="text-amz-orange" />, message: `You selected ${safeVariant}. Note that this runs large, it may lack shape entirely on you.` });
    }

    if (safeColor === "Maroon Floral" || safeColor === "default") {
      score -= 5;
      interventions.push({ icon: <FiInfo className="text-[#565959]" />, message: "Rayon fabric is extremely breathable but requires gentle hand washing." });
    } else if (safeColor === "Navy Blue") {
      interventions.push({ icon: <FiCheckCircle className="text-amz-green" />, message: "Navy Blue holds its pattern extremely well after multiple washes." });
    }

    interventions.push({ icon: <HiOutlineLocationMarker className="text-amz-green" />, message: "Location Insight: Delivering to Delhi. Rayon is highly rated for comfort during dry summer heat." });

    const theme = score >= 85 ? "green" : "yellow";
    const label = score >= 90 ? "Perfect fit match" : score >= 75 ? "Fit & material insights" : "Fit risk detected";
    return { score, label, theme, interventions };
  }

  if (productId === "prod-003") { // Lamp
    let score = 85;
    let interventions = [];
    
    interventions.push({ icon: <FiClock className="text-amz-link" />, message: "Compatible setup: The flexible gooseneck is highly rated by other 'Standing Desk' buyers (purchased Mar 2026)." });

    if (safeVariant === "Warm White (Relax)") {
      score = 98;
      interventions.push({ icon: <FiCheckCircle className="text-amz-green" />, message: "Warm White reduces eye strain and is perfect for night-time reading." });
      return { score, label: "Ideal for your setup", theme: "green", interventions };
    } else {
      interventions.push({ icon: <FaLightbulb className="text-amz-orange" />, message: "Currently viewing 'Cool White'. Need softer light for reading? Try the 'Warm White' variant." });
      return { score, label: "Great for study desks", theme: "green", interventions };
    }
  }

  if (productId === "prod-005") { // Speaker
    return {
      score: 95, label: "Highly compatible choice", theme: "green",
      interventions: [
        { icon: <FiSmartphone className="text-amz-link" />, message: "Seamless Pairing: Bluetooth 5.1 is perfectly compatible with the iPhone 14 you purchased last year." },
        { icon: <FaCheck className="text-amz-green" />, message: "Planning an outdoor trip? IP67 waterproofing matches the highest customer expectations for beach use." },
        { icon: <FiInfo className="text-[#565959]" />, message: "Weighs 550g. Fits in standard day-backpacks perfectly." },
      ]
    };
  }

  if (productId === "prod-001") { // Earbuds
    let score = 92;
    let theme = "green";
    let interventions = [];

    interventions.push({ icon: <HiOutlineLocationMarker className="text-amz-link" />, message: "Location Insight: Delivering to Mumbai. The IPX4 rating is excellent for handling high monsoon humidity." });

    if (safeVariant === "Bluetooth 4.2 (Legacy)") {
      score = 70;
      theme = "yellow";
      interventions.push({ icon: <FiSmartphone className="text-amz-orange" />, message: "Compatibility Risk: You recently bought an iPhone 14. The older 4.2 edition may experience audio lag." });
    } else {
      score = 98;
      theme = "green";
      interventions.push({ icon: <FiSmartphone className="text-amz-green" />, message: "Seamless Pairing: The Bluetooth 5.3 edition is perfectly compatible with the iPhone 14 you purchased last year." });
      interventions.push({ icon: <FiUser className="text-amz-orange" />, message: "You frequently listen to podcasts. The balanced EQ on this edition is highly rated for voice clarity." });
    }

    const label = score >= 90 ? "Highly compatible choice" : "Compatibility risk detected";
    return { score, label, theme: theme as "green"|"yellow", interventions };
  }

  // Absolute fallback for unknown products
  return {
    score: 90, label: "Verified Purchase", theme: "green",
    interventions: [
      { icon: <FiCheckCircle className="text-amz-green" />, message: "This item has strong community feedback." }
    ]
  };
}

export default function ConfidenceCard({ 
  productId, 
  activeVariant, 
  activeColor 
}: { 
  productId: string, 
  activeVariant: string,
  activeColor: string 
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [productId, activeVariant, activeColor]);

  if (loading) {
    return (
      <div className="mt-3 border border-[#DDD] rounded-sm p-4 bg-white skeleton-pulse">
        <div className="flex gap-3 items-center mb-2">
          <div className="w-6 h-6 rounded-full bg-[#EEE]" />
          <div className="w-40 h-5 rounded-sm bg-[#EEE]" />
        </div>
        <div className="w-full h-1.5 rounded-full bg-[#EEE] mb-2" />
        <div className="w-48 h-3 rounded-sm bg-[#EEE]" />
      </div>
    );
  }

  const data = getConfidencePrediction(productId, activeVariant, activeColor);

  const bg = data.theme === "green" ? "bg-[#F0FAF0]" : "bg-[#FFF8E7]";
  const border = data.theme === "green" ? "border-[#D5EDDA]" : "border-[#F5DEB3]";
  const text = data.theme === "green" ? "text-[#067D62]" : "text-[#B8860B]";
  const Icon = data.theme === "green" ? FiCheckCircle : FiInfo;

  return (
    <div className={`mt-3 border rounded-sm overflow-hidden ${border}`} id="confidence-card">
      <div className={`${bg} px-4 py-3 cursor-pointer`} onClick={() => setIsExpanded(!isExpanded)}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HiShieldCheck className={`text-xl ${text}`} />
            <span className={`text-base-amz font-bold ${text}`}>
              Purchase Confidence
            </span>
          </div>
          <span className={`text-xl-amz font-bold ${text}`}>
            {data.score}%
          </span>
        </div>

        <div className="mt-2 h-[6px] bg-white/60 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out ${
              data.theme === "green" ? "bg-[#067D62]" : "bg-[#B8860B]"
            }`}
            style={{ width: `${data.score}%` }}
          />
        </div>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1.5">
            <Icon className={`text-sm ${text}`} />
            <span className={`text-xs-amz font-medium ${text}`}>
              {data.label}
            </span>
          </div>
          {isExpanded ? <FiChevronUp className={text} /> : <FiChevronDown className={text} />}
        </div>
      </div>

      {isExpanded && (
        <div className="px-4 py-3 bg-white border-t border-transparent">
          <p className="text-xs-amz font-bold text-amz-dark mb-2">Insights to help you choose:</p>
          <div className="space-y-2">
            {data.interventions.map((intervention, i) => (
              <div key={i} className="flex items-start gap-2.5 text-xs-amz text-[#0F1111] bg-[#F7F8F8] rounded-sm p-2.5 border border-[#EEE]">
                <div className="mt-0.5 flex-shrink-0 text-sm">
                  {intervention.icon}
                </div>
                <span className="leading-relaxed">{intervention.message}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
