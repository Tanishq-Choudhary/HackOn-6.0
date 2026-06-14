"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { FiMinimize2, FiHelpCircle, FiChevronRight } from "react-icons/fi";

export default function EvaluatorGuide() {
  const [isOpen, setIsOpen] = useState(true);
  const [mounted, setMounted] = useState(false);
  
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Open the guide when path changes
  useEffect(() => {
    if (mounted) {
      setIsOpen(true);
    }
  }, [pathname, mounted]);

  if (!mounted) return null;

  // Derive state based on the current URL
  let phase = "";
  let title = "";
  let content = "";
  let buttons: React.ReactNode = null;
  let backButton: React.ReactNode = null;
  let stepNumber = 1;
  const totalSteps = 4; // High level concept

  if (pathname === "/") {
    phase = "Intro";
    title = "Welcome to Project Insight";
    content = "Welcome Evaluators! To begin Phase 1 (Prevent), please select any product from the 'Today's Deals' shelf below. Feel free to close this guide at any time to evaluate on your own.";
    stepNumber = 1;
    buttons = (
      <div className="text-xs font-bold text-amz-dark flex items-center gap-1">
        Select a product to continue <FiChevronRight />
      </div>
    );
  } 
  else if (pathname.startsWith("/product/")) {
    phase = "Prevent";
    stepNumber = 2;
    
    if (pathname.includes("prod-001")) {
      title = "Tech Logic";
      content = "Take a look at the compatibility checks on this page. Try changing your device version to 'Bluetooth 4.2' in the dropdown to see how the system identifies and warns about incompatible tech purchases.";
      buttons = (
        <>
          <button 
            onClick={() => router.push('/product/prod-002')}
            className="text-amz-link hover:underline text-xs font-bold"
          >
            Explore Apparel
          </button>
          <button 
            onClick={() => router.push('/product/prod-003')}
            className="text-amz-link hover:underline text-xs font-bold"
          >
            Explore Home
          </button>
          <button 
            onClick={() => router.push('/returns')}
            className="btn-amz-yellow text-xs px-4 py-1.5 font-bold flex items-center gap-1 shadow-sm"
          >
            Next: Returns Portal <FiChevronRight className="text-sm" />
          </button>
        </>
      );
    } 
    else if (pathname.includes("prod-002") || pathname.includes("prod-004")) {
      title = "Apparel Logic";
      content = "Notice how the experience adapts to apparel. The AI checks sizing against the user's purchase history and assesses color-mismatch return rates. Try selecting different sizes and colors to see the risk assessment change dynamically.";
      buttons = (
        <>
          <button 
            onClick={() => router.push('/product/prod-001')}
            className="text-amz-link hover:underline text-xs font-bold"
          >
            Explore Tech
          </button>
          <button 
            onClick={() => router.push('/product/prod-003')}
            className="text-amz-link hover:underline text-xs font-bold"
          >
            Explore Home
          </button>
          <button 
            onClick={() => router.push('/returns')}
            className="btn-amz-yellow text-xs px-4 py-1.5 font-bold flex items-center gap-1 shadow-sm"
          >
            Next: Returns <FiChevronRight className="text-sm" />
          </button>
        </>
      );
    }
    else if (pathname.includes("prod-003")) {
      title = "Home & Decor Logic";
      content = "For home items like this lamp, the AI provides setup-specific recommendations. Try changing the light temperature to 'Cool White' to see how it suggests better options for a study desk environment.";
      buttons = (
        <>
          <button 
            onClick={() => router.push('/product/prod-001')}
            className="text-amz-link hover:underline text-xs font-bold"
          >
            Explore Tech
          </button>
          <button 
            onClick={() => router.push('/returns')}
            className="btn-amz-yellow text-xs px-4 py-1.5 font-bold flex items-center gap-1 shadow-sm"
          >
            Next: Returns <FiChevronRight className="text-sm" />
          </button>
        </>
      );
    }
    else {
      title = "Dynamic Logic";
      content = "Explore the page to see our AI purchase confidence scores. When you're ready, proceed to Phase 2 to see the Returns intercept flow.";
      buttons = (
        <button 
          onClick={() => router.push('/returns')}
          className="btn-amz-yellow text-xs px-4 py-1.5 font-bold flex items-center gap-1 shadow-sm ml-auto"
        >
          Next: Returns <FiChevronRight className="text-sm" />
        </button>
      );
    }

    backButton = (
      <button 
        onClick={() => router.push('/')}
        className="text-[#565959] hover:text-amz-dark text-xs font-bold"
      >
        Back
      </button>
    );
  }
  else if (pathname === "/returns") {
    phase = "Recover";
    title = "Phase 2: Recover";
    content = "Welcome to the Returns Portal. First, select an item to return. As you choose a return reason, notice how the system dynamically suggests better alternatives to save the sale! If you proceed past the nudges, try uploading a photo of any object around you to test the computer vision grading.";
    stepNumber = 3;
    buttons = (
      <button 
        onClick={() => router.push('/seller')}
        className="btn-amz-yellow text-xs px-4 py-1.5 font-bold flex items-center gap-1 shadow-sm ml-auto"
      >
        Next: Seller Dashboard <FiChevronRight className="text-sm" />
      </button>
    );
    backButton = (
      <button 
        onClick={() => router.push('/product/prod-001')}
        className="text-[#565959] hover:text-amz-dark text-xs font-bold"
      >
        Back
      </button>
    );
  }
  else if (pathname === "/seller") {
    phase = "Improve";
    title = "Phase 3: Improve";
    content = "Welcome to the Seller Dashboard. All return data flows back here. In the Listing Insights section, notice how NLP aggregates customer feedback to suggest specific listing improvements, closing the loop to prevent future returns.";
    stepNumber = 4;
    buttons = (
      <button 
        onClick={() => setIsOpen(false)}
        className="btn-amz-yellow text-xs px-4 py-1.5 font-bold flex items-center gap-1 shadow-sm ml-auto"
      >
        Finish Tour
      </button>
    );
    backButton = (
      <button 
        onClick={() => router.push('/returns')}
        className="text-[#565959] hover:text-amz-dark text-xs font-bold"
      >
        Back
      </button>
    );
  }
  else {
    phase = "Explore";
    title = "Exploring Freely";
    content = "You're exploring other pages. Feel free to browse, or jump to one of the main phases of our project using the links below.";
    buttons = (
      <button 
        onClick={() => router.push('/')}
        className="text-amz-link hover:underline text-xs font-bold ml-auto"
      >
        Back to Home
      </button>
    );
  }

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed top-1/2 -translate-y-1/2 right-3 sm:right-6 z-[9999] w-11 h-11 sm:w-12 sm:h-12 bg-amz-dark text-white rounded-full flex items-center justify-center shadow-xl border-2 border-amz-orange hover:scale-110 transition-transform group"
        aria-label="Open Evaluator Guide"
      >
        <FiHelpCircle className="text-xl sm:text-2xl" />
        <span className="absolute right-14 bg-amz-dark text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity hidden sm:block">
          Open Evaluator Guide
        </span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-3 right-3 left-3 sm:bottom-6 sm:left-auto sm:right-6 z-[9999] sm:w-[360px] bg-white border border-[#D5D9D9] rounded-lg sm:rounded-md shadow-2xl overflow-hidden flex flex-col max-h-[70vh] sm:max-h-none">
      {/* Header */}
      <div className="bg-amz-dark text-white px-3 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between border-b-[3px] border-amz-orange">
        <div className="flex items-center gap-2">
          <div className="bg-amz-orange text-amz-dark text-[10px] font-bold px-1.5 py-0.5 rounded leading-none uppercase">
            Evaluator Guide • Step {stepNumber}/{totalSteps}
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button onClick={() => setIsOpen(false)} className="text-[#CCC] hover:text-white transition-colors" aria-label="Minimize">
            <FiMinimize2 />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 relative overflow-y-auto">
        <div className="text-xs text-[#565959] font-bold tracking-wider uppercase mb-1">
          {phase} Phase
        </div>
        <h3 className="text-base sm:text-lg-amz font-bold text-amz-dark mb-1.5 sm:mb-2 leading-tight">
          {title}
        </h3>
        <p className="text-xs sm:text-sm-amz text-[#0F1111] leading-relaxed">
          {content}
        </p>
      </div>

      {/* Footer / Controls */}
      <div className="bg-[#F0F2F2] px-3 sm:px-4 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#D5D9D9]">
        {backButton && <div>{backButton}</div>}
        <div className="flex-1 flex flex-wrap items-center justify-end gap-2 sm:gap-3">
          {buttons}
        </div>
      </div>
    </div>
  );
}
