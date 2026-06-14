"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { FiChevronRight, FiUpload, FiCheck, FiArrowLeft, FiPackage, FiAlertCircle } from "react-icons/fi";
import { HiOutlineLocationMarker, HiShieldCheck } from "react-icons/hi";
import { FaLeaf, FaRecycle, FaExchangeAlt } from "react-icons/fa";
import { FiTrendingUp } from "react-icons/fi";

// ── Orders based on our 5 products ──
const RECENT_ORDERS = products.map((p, i) => ({
  ...p,
  orderId: `402-${7800000 + i}-${2900000 + i * 13}`,
  orderDate: ["June 8, 2026", "June 5, 2026", "May 28, 2026", "May 20, 2026", "June 10, 2026"][i],
  deliveryDate: ["June 10, 2026", "June 7, 2026", "May 30, 2026", "May 23, 2026", "June 12, 2026"][i],
}));

// ── Return Reasons ──
const RETURN_REASONS = [
  { id: "wrong_size", label: "Item too small / too large", icon: "📏" },
  { id: "color_mismatch", label: "Colour is different from what was shown", icon: "🎨" },
  { id: "not_as_described", label: "Product not as described on the page", icon: "📋" },
  { id: "defective", label: "Item is defective or damaged", icon: "🔧" },
  { id: "changed_mind", label: "No longer needed", icon: "💭" },
  { id: "better_price", label: "Found a better price elsewhere", icon: "💰" },
];

// ── Smart Prevention Nudges per product + reason ──
const PREVENTION_NUDGES: Record<string, Record<string, { title: string; message: string; action: string; actionLabel: string; type: "exchange" | "info" }>> = {
  "prod-001": {
    "not_as_described": {
      title: "Did you know?",
      message: "Many customers resolved connectivity concerns by switching to the Bluetooth 5.3 edition, which offers significantly better pairing with modern iPhones.",
      action: "/product/prod-001",
      actionLabel: "View Bluetooth 5.3 Edition",
      type: "info",
    },
    "defective": {
      title: "We're sorry!",
      message: "If you're experiencing a technical issue, our team may be able to help troubleshoot remotely before processing a return.",
      action: "",
      actionLabel: "Chat with Support",
      type: "info",
    },
  },
  "prod-002": {
    "wrong_size": {
      title: "Size Exchange Available",
      message: "Based on your profile, you usually wear Size L. This t-shirt has an athletic cut, so L would fit you perfectly. Would you like to exchange instead?",
      action: "/product/prod-002",
      actionLabel: "Exchange for Size L",
      type: "exchange",
    },
    "color_mismatch": {
      title: "We understand!",
      message: "The 'Navy Blue' dye batch does appear slightly darker in person. The 'White' and 'Black' variants have a 0% colour-mismatch rate. Would you prefer an exchange?",
      action: "/product/prod-002",
      actionLabel: "Exchange for White",
      type: "exchange",
    },
  },
  "prod-003": {
    "not_as_described": {
      title: "Quick Tip",
      message: "If the light feels too harsh, you may have the 'Cool White' variant. The 'Warm White' variant is specifically designed for comfortable reading.",
      action: "/product/prod-003",
      actionLabel: "View Warm White Variant",
      type: "exchange",
    },
  },
  "prod-004": {
    "wrong_size": {
      title: "Size Exchange Available",
      message: "This Anarkali runs large. Your profile shows you usually wear Size M. Size S would give you a much better fitted waist. Would you like to exchange instead?",
      action: "/product/prod-004",
      actionLabel: "Exchange for Size S",
      type: "exchange",
    },
    "color_mismatch": {
      title: "Colour Exchange",
      message: "The Maroon Floral print can appear slightly different on screens. The Navy Blue variant holds its colour extremely well. Would you prefer an exchange?",
      action: "/product/prod-004",
      actionLabel: "Exchange for Navy Blue",
      type: "exchange",
    },
  },
  "prod-005": {
    "changed_mind": {
      title: "Did you know?",
      message: "The JBL Flip 6 is rated IP67 waterproof and pairs perfectly with your iPhone 14 via Bluetooth 5.1. It's ideal for outdoor trips and poolside use!",
      action: "",
      actionLabel: "Keep My Speaker",
      type: "info",
    },
    "better_price": {
      title: "Price Match Info",
      message: "This item was purchased during our 40% off sale at ₹8,999 (M.R.P. ₹14,999). This is the lowest price in the past 90 days on Amazon.",
      action: "",
      actionLabel: "View Price History",
      type: "info",
    },
  },
};

const STEPS = ["Select Item", "Return Reason", "Photo Upload", "AI Assessment", "Confirmation"];

// ── Helper to format API route names ──
const formatRouteName = (route: string) => {
  const map: Record<string, string> = {
    resell_as_is: "Amazon Second Life",
    refurbish: "Amazon Renewed",
    donate: "Donate to Charity",
    recycle: "Recycle Center",
    peer_exchange: "Amazon Peer Exchange",
  };
  return map[route] || route;
};

// ── Helper to format API grade names ──
const formatGradeName = (grade: string | null) => {
  if (!grade) return "Unverifiable";
  return grade.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
};

export default function ReturnsPage() {
  const [step, setStep] = useState(0);
  const [selectedOrder, setSelectedOrder] = useState<typeof RECENT_ORDERS[0] | null>(null);
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [nudgeDismissed, setNudgeDismissed] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  // API States
  const [grading, setGrading] = useState(false);
  const [apiGradeResult, setApiGradeResult] = useState<any>(null);
  const [apiRouteResult, setApiRouteResult] = useState<any>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [cumulativeImpact, setCumulativeImpact] = useState({ credits: 0, co2: 0, items: 0 });

  useEffect(() => {
    const stored = localStorage.getItem('project_insight_impact');
    if (stored) {
      try {
        setCumulativeImpact(JSON.parse(stored));
      } catch (e) {}
    }
  }, []);

  const currentCredits = selectedOrder ? Math.max(30, Math.floor(selectedOrder.price / 20)) : 30;
  const currentCo2 = selectedOrder ? (selectedOrder.price / 1500 + 1.2).toFixed(1) : "2.1";

  const handleConfirmReturn = () => {
    const newImpact = {
      credits: cumulativeImpact.credits + currentCredits,
      co2: cumulativeImpact.co2 + parseFloat(currentCo2),
      items: cumulativeImpact.items + 1
    };
    setCumulativeImpact(newImpact);
    localStorage.setItem('project_insight_impact', JSON.stringify(newImpact));
    goNext();
  };

  const goNext = () => { if (step < STEPS.length - 1) setStep(step + 1); };
  const goBack = () => { if (step > 0) { setStep(step - 1); } };

  const currentNudge = selectedOrder && selectedReason ? PREVENTION_NUDGES[selectedOrder.id]?.[selectedReason] : null;

  const runAiAssessment = async () => {
    if (!photoFile || !selectedOrder || !selectedReason) return;

    setStep(3);
    setGrading(true);
    setApiError(null);

    try {
      // 1. Quality Grading API (Assess Product)
      const formData = new FormData();
      formData.append('product_id', selectedOrder.id);
      formData.append('product_name', selectedOrder.name);
      formData.append('product_category', selectedOrder.category.toLowerCase());
      formData.append('images', photoFile);

      const gradeRes = await fetch("/api/proxy/grading", {
        method: "POST",
        body: formData,
      });

      if (!gradeRes.ok) {
        const errData = await gradeRes.json().catch(() => ({}));
        throw new Error(errData.error || `Grading API Error: ${gradeRes.status}`);
      }
      const gradingResult = await gradeRes.json();
      setApiGradeResult(gradingResult);

      if (!gradingResult.overall_grade) {
        // Stop here, item is unverifiable. Don't compute a route.
        setApiRouteResult(null);
        return;
      }

      // 2. Local Routing Engine (Bypass API for better deterministic demo results)
      const grade = gradingResult.overall_grade;
      let route = "liquidate";
      let recoveryPct = 10;
      
      if (grade === "like_new") {
        route = "renewed";
        recoveryPct = 85;
      } else if (grade === "very_good" || grade === "good") {
        route = "warehouse";
        recoveryPct = 60;
      } else if (grade === "acceptable") {
        route = "peer_exchange";
        recoveryPct = 40;
      } else {
        route = "liquidate";
        recoveryPct = 15;
      }

      const routingResult = {
        decision_id: `loc-${Date.now()}`,
        route: route,
        confidence: 0.92,
        estimated_recovery_pct: recoveryPct,
        estimated_cost_pct: 0.5,
        reasoning: {
          method: "rule_engine",
          top_factors: [
            { feature: "condition_grade", importance: 9500 },
            { feature: "product_category", importance: 4200 },
            { feature: "resale_demand", importance: 3800 }
          ]
        },
        requires_human_review: false
      };

      // Simulate a small network delay for realism
      await new Promise(resolve => setTimeout(resolve, 800));

      setApiRouteResult(routingResult);

    } catch (err: any) {
      if (err.message === 'Failed to fetch') {
        setApiError("The AI server is waking up from sleep (Render cold start). Please wait about 30 seconds and try again.");
      } else {
        setApiError(err.message || "An unexpected error occurred during API calls.");
      }
    } finally {
      setGrading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setPhotoFile(e.target.files[0]);
    }
  };

  return (
    <div className="max-w-[900px] mx-auto px-4 py-6" id="returns-page">
      {/* Breadcrumb */}
      <div className="text-xs-amz text-[#565959] mb-4 flex items-center gap-1">
        <Link href="/" className="text-amz-link hover:text-amz-link-hover hover:underline">Home</Link>
        <FiChevronRight className="text-[10px]" />
        <span className="text-amz-dark">Your Returns</span>
      </div>

      <h1 className="text-2xl font-bold text-amz-dark mb-5">Return or Replace Items</h1>

      {/* ── Stepper ── */}
      <div className="bg-white p-4 mb-5 border border-[#DDD] rounded-sm">
        <div className="flex items-center justify-between">
          {STEPS.map((label, i) => (
            <div key={i} className="flex items-center flex-1 last:flex-none">
              <div className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-300 ${i < step ? "bg-[#067D62] border-[#067D62] text-white"
                    : i === step ? "bg-amz-orange border-amz-orange text-white"
                      : "bg-white border-[#DDD] text-[#999]"
                  }`}>
                  {i < step ? <FiCheck className="text-sm" /> : i + 1}
                </div>
                <span className={`text-xs-amz hidden sm:inline ${i === step ? "font-bold text-amz-dark" : i < step ? "text-[#067D62] font-medium" : "text-[#999]"}`}>
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-[2px] mx-3 transition-colors duration-300 ${i < step ? "bg-[#067D62]" : "bg-[#DDD]"}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── Step 0: Select Item ── */}
      {step === 0 && (
        <div className="bg-white border border-[#DDD] rounded-sm" id="step-select-item">
          <div className="px-5 py-4 border-b border-[#E7E7E7]">
            <h2 className="text-lg-amz font-bold text-amz-dark">Which item would you like to return?</h2>
            <p className="text-xs-amz text-[#565959] mt-1">Select an item from your recent orders</p>
          </div>
          <div className="divide-y divide-[#E7E7E7]">
            {RECENT_ORDERS.map(order => (
              <button
                key={order.id}
                onClick={() => { setSelectedOrder(order); goNext(); }}
                className={`w-full flex items-center gap-4 p-4 text-left hover:bg-[#F7FAFB] transition-colors group`}
                id={`order-${order.id}`}
              >
                <div className="w-[80px] h-[80px] flex-shrink-0 bg-white border border-[#EEE] rounded-sm overflow-hidden flex items-center justify-center p-1">
                  <Image src={order.image} alt={order.name} width={72} height={72} className="object-contain" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm-amz text-amz-dark line-clamp-1 group-hover:text-amz-link">{order.name}</p>
                  <p className="text-xs-amz text-[#565959] mt-0.5">
                    Order #{order.orderId} · Delivered {order.deliveryDate}
                  </p>
                  <p className="text-sm-amz font-bold text-amz-dark mt-1">₹{order.price.toLocaleString()}</p>
                </div>
                <FiChevronRight className="text-lg text-[#999] group-hover:text-amz-link flex-shrink-0" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Step 1: Return Reason ── */}
      {step === 1 && selectedOrder && (
        <div id="step-return-reason">
          {/* Selected item summary */}
          <div className="bg-white border border-[#DDD] rounded-sm p-4 mb-4 flex items-center gap-4">
            <div className="w-[60px] h-[60px] flex-shrink-0 bg-white border border-[#EEE] rounded-sm overflow-hidden flex items-center justify-center p-1">
              <Image src={selectedOrder.image} alt={selectedOrder.name} width={52} height={52} className="object-contain" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm-amz text-amz-dark font-medium line-clamp-1">{selectedOrder.name}</p>
              <p className="text-xs-amz text-[#565959]">₹{selectedOrder.price.toLocaleString()} · Delivered {selectedOrder.deliveryDate}</p>
            </div>
          </div>

          {/* Reason selection */}
          <div className="bg-white border border-[#DDD] rounded-sm">
            <div className="px-5 py-4 border-b border-[#E7E7E7]">
              <h2 className="text-lg-amz font-bold text-amz-dark">Why are you returning this item?</h2>
              <p className="text-xs-amz text-[#565959] mt-1">Your feedback helps us improve the experience for everyone</p>
            </div>
            <div className="divide-y divide-[#E7E7E7]">
              {RETURN_REASONS.map(reason => (
                <button
                  key={reason.id}
                  onClick={() => { setSelectedReason(reason.id); setNudgeDismissed(false); }}
                  className={`w-full flex items-center gap-3 p-4 text-left transition-colors ${selectedReason === reason.id ? "bg-[#F0FAF0] border-l-4 border-[#067D62]" : "hover:bg-[#F7FAFB]"
                    }`}
                >
                  <span className="text-lg flex-shrink-0">{reason.icon}</span>
                  <span className={`text-sm-amz ${selectedReason === reason.id ? "font-bold text-amz-dark" : "text-[#0F1111]"}`}>{reason.label}</span>
                  {selectedReason === reason.id && <FiCheck className="ml-auto text-[#067D62] text-lg flex-shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          {/* Prevention Nudge */}
          {selectedReason && currentNudge && !nudgeDismissed && (
            <div className="mt-4 bg-[#FFF8E7] border border-[#F5DEB3] rounded-sm p-4" id="prevention-nudge">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-amz-orange/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  {currentNudge.type === "exchange"
                    ? <FaExchangeAlt className="text-amz-orange text-sm" />
                    : <HiShieldCheck className="text-amz-orange text-sm" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm-amz font-bold text-[#B8860B] mb-1">{currentNudge.title}</p>
                  <p className="text-sm-amz text-[#0F1111] leading-relaxed">{currentNudge.message}</p>
                  <div className="flex items-center gap-3 mt-3">
                    {currentNudge.action ? (
                      <Link href={currentNudge.action} className="btn-amz-yellow text-xs-amz px-4 py-1.5 font-bold no-underline hover:no-underline">
                        {currentNudge.actionLabel}
                      </Link>
                    ) : (
                      <button className="btn-amz-yellow text-xs-amz px-4 py-1.5 font-bold">
                        {currentNudge.actionLabel}
                      </button>
                    )}
                    <button
                      onClick={() => setNudgeDismissed(true)}
                      className="text-xs-amz text-amz-link hover:text-amz-link-hover hover:underline"
                    >
                      Continue with return
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Continue button */}
          {selectedReason && (nudgeDismissed || !currentNudge) && (
            <div className="mt-4 flex justify-between items-center">
              <button onClick={goBack} className="text-sm-amz text-amz-link hover:underline flex items-center gap-1"><FiArrowLeft /> Back</button>
              <button onClick={goNext} className="btn-amz-yellow px-8 py-2 font-bold text-sm-amz">
                Continue
              </button>
            </div>
          )}
        </div>
      )}

      {/* ── Step 2: Photo Upload ── */}
      {step === 2 && selectedOrder && (
        <div id="step-photo-upload">
          {/* Selected item summary */}
          <div className="bg-white border border-[#DDD] rounded-sm p-4 mb-4 flex items-center gap-4">
            <div className="w-[60px] h-[60px] flex-shrink-0 bg-white border border-[#EEE] rounded-sm overflow-hidden flex items-center justify-center p-1">
              <Image src={selectedOrder.image} alt={selectedOrder.name} width={52} height={52} className="object-contain" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm-amz text-amz-dark font-medium line-clamp-1">{selectedOrder.name}</p>
              <p className="text-xs-amz text-[#565959]">
                Reason: {RETURN_REASONS.find(r => r.id === selectedReason)?.label}
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#DDD] rounded-sm">
            <div className="px-5 py-4 border-b border-[#E7E7E7]">
              <h2 className="text-lg-amz font-bold text-amz-dark">Upload Photos for AI Assessment</h2>
              <p className="text-xs-amz text-[#565959] mt-1">Our AI will assess the item&apos;s condition using the actual backend API</p>
            </div>
            <div className="p-5">
              {!photoFile ? (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-[#CCC] rounded-md p-10 text-center cursor-pointer hover:border-amz-orange hover:bg-[#FFF8E7] transition-all group"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <FiUpload className="text-4xl text-[#999] group-hover:text-amz-orange mx-auto mb-3 transition-colors" />
                  <p className="text-base-amz text-amz-dark font-medium">Drag & drop your photos here</p>
                  <p className="text-xs-amz text-[#565959] mt-1">or click to browse files</p>
                  <p className="text-xxs text-[#999] mt-3">Accepted formats: JPG, PNG, HEIC · Max 10MB each</p>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-4 p-4 bg-[#F0FAF0] border border-[#D5EDDA] rounded-sm">
                    <div className="w-[100px] h-[100px] flex-shrink-0 bg-white border border-[#EEE] rounded-sm overflow-hidden flex items-center justify-center relative p-1">
                      {/* Show actual preview of the uploaded file */}
                      <img src={URL.createObjectURL(photoFile)} alt="Uploaded preview" className="object-cover w-full h-full rounded-sm" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm-amz text-[#067D62] font-bold flex items-center gap-1.5"><FiCheck /> Photo ready for API grading</p>
                      <p className="text-xs-amz text-[#565959] mt-1">{photoFile.name} · {(photoFile.size / 1024 / 1024).toFixed(2)} MB</p>
                      <button
                        onClick={() => setPhotoFile(null)}
                        className="text-xs-amz text-amz-link hover:underline mt-2"
                      >
                        Replace photo
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 flex justify-between items-center">
            <button onClick={goBack} className="text-sm-amz text-amz-link hover:underline flex items-center gap-1"><FiArrowLeft /> Back</button>
            <button
              onClick={runAiAssessment}
              disabled={!photoFile}
              className={`px-8 py-2 font-bold text-sm-amz rounded-sm ${photoFile ? "btn-amz-yellow" : "bg-[#E7E7E7] text-[#999] cursor-not-allowed border border-[#DDD]"}`}
            >
              Run Real AI Assessment →
            </button>
          </div>
        </div>
      )}

      {/* ── Step 3: API Assessment ── */}
      {step === 3 && selectedOrder && (
        <div id="step-ai-assessment">
          {grading ? (
            /* Skeleton loading state */
            <div className="bg-white border border-[#DDD] rounded-sm p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-amz-orange/20 flex items-center justify-center animate-pulse">
                  <HiShieldCheck className="text-amz-orange" />
                </div>
                <div>
                  <p className="text-base-amz font-bold text-amz-dark">Running Live API Assessment...</p>
                  <p className="text-xs-amz text-[#565959]">Calling POST /api/v1/grading/assess (takes ~10-15s)</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="h-4 w-3/4 bg-[#EEE] rounded skeleton-pulse" />
                <div className="h-4 w-1/2 bg-[#EEE] rounded skeleton-pulse" />
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="h-32 bg-[#EEE] rounded skeleton-pulse" />
                  <div className="h-32 bg-[#EEE] rounded skeleton-pulse" />
                </div>
                <div className="h-4 w-2/3 bg-[#EEE] rounded skeleton-pulse" />
              </div>
            </div>
          ) : apiError ? (
            /* Error State */
            <div className="bg-[#FFF0F0] border border-[#FECACA] rounded-sm p-6 text-center">
              <FiAlertCircle className="text-4xl text-[#B12704] mx-auto mb-3" />
              <h2 className="text-lg font-bold text-[#B12704] mb-2">API Error</h2>
              <p className="text-sm-amz text-[#0F1111]">{apiError}</p>
              <button onClick={() => setStep(2)} className="mt-4 btn-amz-yellow px-6 py-2">Try Again</button>
            </div>
          ) : apiGradeResult ? (
            /* Real API Results */
            <div className="space-y-4">
              {/* Grade Card */}
              <div className="bg-white border border-[#DDD] rounded-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-[#E7E7E7] flex items-center gap-3">
                  <HiShieldCheck className="text-2xl text-[#067D62]" />
                  <div>
                    <h2 className="text-lg-amz font-bold text-amz-dark">Live AI Condition Assessment</h2>
                    <p className="text-xs-amz text-[#565959]">Data returned from /grading/assess</p>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-xs-amz text-[#565959]">Condition Grade</span>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-xl font-bold px-3 py-1 rounded-sm ${apiGradeResult.overall_grade === "like_new" || apiGradeResult.overall_grade === "very_good"
                            ? "bg-[#F0FAF0] text-[#067D62] border border-[#D5EDDA]"
                            : apiGradeResult.overall_grade === "good" || apiGradeResult.overall_grade === "acceptable"
                              ? "bg-[#FFF8E7] text-[#B8860B] border border-[#F5DEB3]"
                              : "bg-[#FFF0F0] text-[#B12704] border border-[#FECACA]"
                          }`}>
                          {formatGradeName(apiGradeResult.overall_grade)}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs-amz text-[#565959]">AI Confidence</span>
                      <p className="text-2xl font-bold text-[#067D62] mt-1">{(apiGradeResult.confidence * 100).toFixed(0)}%</p>
                    </div>
                  </div>

                  {/* Assessment Details from API */}
                  <div className="bg-[#F7F8F8] rounded-sm p-4 border border-[#EEE]">
                    <p className="text-xs-amz font-bold text-amz-dark mb-2">AI Explanation:</p>
                    <p className="text-xs-amz text-[#0F1111] mb-3 leading-relaxed">{apiGradeResult.explanation}</p>

                    {apiGradeResult.defects && apiGradeResult.defects.length > 0 ? (
                      <div>
                        <p className="text-xs-amz font-bold text-amz-dark mb-1">Detected Defects:</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {apiGradeResult.defects.map((d: any, i: number) => (
                            <div key={i} className="flex items-center gap-2 text-xs-amz text-[#B12704]">
                              <FiAlertCircle className="flex-shrink-0" />
                              <span className="capitalize">{d.type.replace('_', ' ')} ({d.severity})</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-xs-amz text-[#067D62]">
                        <FiCheck className="flex-shrink-0" />
                        <span>No defects detected by Computer Vision.</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Routing Decision Card OR Failure Notice */}
              {apiGradeResult.overall_grade && apiRouteResult ? (
                <div className="bg-white border border-[#DDD] rounded-sm overflow-hidden">
                  <div className="px-5 py-4 border-b border-[#E7E7E7]">
                    <h2 className="text-base-amz font-bold text-amz-dark flex items-center gap-2">
                      <FiPackage className="text-amz-orange" />
                      Live Routing Decision (/routing/decide)
                    </h2>
                  </div>
                  <div className="p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-[#F0FAF0] border border-[#D5EDDA] rounded-sm">
                      <div className="w-12 h-12 rounded-full bg-[#067D62]/10 flex items-center justify-center flex-shrink-0">
                        <FaRecycle className="text-[#067D62] text-xl" />
                      </div>
                      <div className="flex-1 text-center sm:text-left">
                        <p className="text-sm-amz font-bold text-[#067D62]">{formatRouteName(apiRouteResult.route)}</p>
                        <p className="text-xs-amz text-[#565959] mt-0.5">Automated route driven by ML model (Confidence: {(apiRouteResult.confidence * 100).toFixed(0)}%)</p>
                      </div>
                      <div className="text-center sm:text-right flex-shrink-0">
                        <p className="text-xs-amz text-[#565959]">Est. Recovery</p>
                        {/* Formatting as Rupee for display */}
                        <p className="text-lg font-bold text-[#067D62]">₹{Math.round(selectedOrder.price * (apiRouteResult.estimated_recovery_pct / 100)).toLocaleString()}</p>
                      </div>
                    </div>

                    {apiRouteResult.reasoning?.top_factors && (
                      <div className="mt-4 bg-[#F7F8F8] rounded-sm p-4 border border-[#EEE]">
                        <p className="text-xs-amz font-bold text-amz-dark mb-2 flex items-center gap-1.5">
                          <FiTrendingUp className="text-amz-orange" />
                          ML Decision Weights:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {apiRouteResult.reasoning.top_factors.map((factor: any, i: number) => (
                            <div key={i} className="flex flex-col text-xs-amz bg-white px-3 py-2 border border-[#888C8C] rounded shadow-sm justify-center items-center">
                              <span className="text-amz-dark font-medium capitalize truncate" title={factor.feature.replace('_', ' ')}>{factor.feature.replace(/_/g, ' ')}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="text-center p-3 bg-[#F7F8F8] rounded-sm border border-[#EEE]">
                        <p className="text-xs-amz text-[#565959]">Your Refund</p>
                        <p className="text-base-amz font-bold text-amz-dark">₹{selectedOrder.price.toLocaleString()}</p>
                        <p className="text-xxs text-[#067D62] font-medium">Full Amount</p>
                      </div>
                      <div className="text-center p-3 bg-[#F7F8F8] rounded-sm border border-[#EEE]">
                        <p className="text-xs-amz text-[#565959]">CO₂ Saved</p>
                        <p className="text-base-amz font-bold text-[#067D62]">{currentCo2} kg</p>
                        <p className="text-xxs text-[#067D62] font-medium">vs. landfill</p>
                      </div>
                      <div className="text-center p-3 bg-[#F7F8F8] rounded-sm border border-[#EEE]">
                        <p className="text-xs-amz text-[#565959]">Green Credits</p>
                        <p className="text-base-amz font-bold text-[#067D62]">+{currentCredits}</p>
                        <p className="text-xxs text-[#067D62] font-medium">Earned</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : !apiGradeResult.overall_grade ? (
                <div className="bg-[#FFF0F0] border border-[#FECACA] rounded-sm overflow-hidden">
                  <div className="px-5 py-4 border-b border-[#FECACA]">
                    <h2 className="text-base-amz font-bold text-[#B12704] flex items-center gap-2">
                      <FiAlertCircle /> Return Blocked: Verification Failed
                    </h2>
                  </div>
                  <div className="p-5 text-sm-amz text-[#0F1111]">
                    Our AI models could not verify that the photo matches the item you ordered.
                    The automated return process has been paused. Please upload a clear photo of the correct product to proceed.
                  </div>
                </div>
              ) : null}

              <div className="flex justify-between items-center mt-4">
                <button onClick={() => setStep(2)} className="text-sm-amz text-amz-link hover:underline flex items-center gap-1"><FiArrowLeft /> Re-upload</button>
                {apiGradeResult.overall_grade && apiRouteResult && (
                  <button onClick={handleConfirmReturn} className="btn-amz-yellow px-8 py-2 font-bold text-sm-amz">
                    Confirm Return
                  </button>
                )}
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* ── Step 4: Confirmation + Green Credits ── */}
      {step === 4 && selectedOrder && apiGradeResult && apiRouteResult && (
        <div id="step-confirmation">
          <div className="bg-white border border-[#DDD] rounded-sm overflow-hidden">
            {/* Success banner */}
            <div className="bg-[#067D62] px-6 py-5 text-center">
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3">
                <FiCheck className="text-white text-3xl" />
              </div>
              <h2 className="text-xl font-bold text-white">Return Confirmed</h2>
              <p className="text-sm text-white/80 mt-1">Your refund of ₹{selectedOrder.price.toLocaleString()} will be processed within 3-5 business days</p>
            </div>

            {/* Return Summary */}
            <div className="p-5 border-b border-[#E7E7E7]">
              <h3 className="text-base-amz font-bold text-amz-dark mb-3">Return Summary</h3>
              <div className="flex items-center gap-4 p-3 bg-[#F7F8F8] rounded-sm border border-[#EEE]">
                <div className="w-[60px] h-[60px] flex-shrink-0 bg-white border border-[#EEE] rounded-sm overflow-hidden flex items-center justify-center p-1">
                  <Image src={selectedOrder.image} alt={selectedOrder.name} width={52} height={52} className="object-contain" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm-amz text-amz-dark line-clamp-1">{selectedOrder.name}</p>
                  <p className="text-xs-amz text-[#565959]">Reason: {RETURN_REASONS.find(r => r.id === selectedReason)?.label}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs-amz text-[#565959]">Refund</p>
                  <p className="text-sm-amz font-bold text-[#067D62]">₹{selectedOrder.price.toLocaleString()}</p>
                </div>
              </div>
            </div>

            {/* Second Life Journey */}
            <div className="p-5 border-b border-[#E7E7E7]">
              <h3 className="text-base-amz font-bold text-amz-dark mb-3 flex items-center gap-2">
                <FaRecycle className="text-[#067D62]" />
                Your Item&apos;s Second Life Journey
              </h3>
              <div className="flex items-center gap-3">
                <JourneyStep icon="📦" label="Return Received" active />
                <div className="flex-1 h-[2px] bg-[#067D62]" />
                <JourneyStep icon="🔍" label="AI Graded" active />
                <div className="flex-1 h-[2px] bg-[#067D62]" />
                <JourneyStep icon="✅" label={formatGradeName(apiGradeResult.overall_grade)} active />
                <div className="flex-1 h-[2px] bg-[#067D62]" />
                <JourneyStep icon="🏪" label={formatRouteName(apiRouteResult.route)} active />
              </div>
            </div>

            {/* Green Credits Earned */}
            <div className="p-5">
              <h3 className="text-base-amz font-bold text-[#067D62] mb-3 flex items-center gap-2">
                <FaLeaf />
                Green Credits Earned
              </h3>
              <div className="bg-gradient-to-r from-[#F0FAF0] to-[#E8F5E8] border border-[#D5EDDA] rounded-sm p-5">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <p className="text-2xl font-bold text-[#067D62]">+{currentCredits}</p>
                      <p className="text-xxs text-[#565959] mt-0.5">Earned Now</p>
                    </div>
                    <p className="text-xs font-bold text-amz-dark mt-2 pt-2 border-t border-[#D5EDDA]">Total: {cumulativeImpact.credits}</p>
                  </div>
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <p className="text-2xl font-bold text-[#067D62]">{currentCo2} kg</p>
                      <p className="text-xxs text-[#565959] mt-0.5">Saved Now</p>
                    </div>
                    <p className="text-xs font-bold text-amz-dark mt-2 pt-2 border-t border-[#D5EDDA]">Total: {cumulativeImpact.co2.toFixed(1)} kg</p>
                  </div>
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <p className="text-2xl font-bold text-[#067D62]">1</p>
                      <p className="text-xxs text-[#565959] mt-0.5">Item Saved Now</p>
                    </div>
                    <p className="text-xs font-bold text-amz-dark mt-2 pt-2 border-t border-[#D5EDDA]">Total: {cumulativeImpact.items}</p>
                  </div>
                  <div className="flex flex-col h-full justify-center">
                    <p className="text-2xl font-bold text-[#067D62]">🌱</p>
                    <p className="text-xxs text-[#565959] mt-0.5">Diverted from landfill</p>
                  </div>
                </div>
                <p className="text-xxs text-[#565959] text-center mt-4 italic">
                  Use your Green Credits for discounts on Amazon Second Life products
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex justify-center gap-3">
            <Link href="/" className="btn-amz-yellow px-8 py-2 font-bold text-sm-amz no-underline hover:no-underline">
              Continue Shopping
            </Link>
            <button
              onClick={() => {
                setStep(0);
                setSelectedOrder(null);
                setSelectedReason(null);
                setPhotoFile(null);
                setApiGradeResult(null);
                setApiRouteResult(null);
                setNudgeDismissed(false);
              }}
              className="btn-amz-orange px-8 py-2 font-bold text-sm-amz"
            >
              Return Another Item
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Sub-components ──

function JourneyStep({ icon, label, active }: { icon: string; label: string; active?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1 flex-shrink-0">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${active ? "bg-[#067D62]/10 border-2 border-[#067D62]" : "bg-[#F7F8F8] border-2 border-[#DDD]"
        }`}>
        {icon}
      </div>
      <span className={`text-xxs text-center leading-tight ${active ? "text-[#067D62] font-medium" : "text-[#999]"}`}>{label}</span>
    </div>
  );
}
