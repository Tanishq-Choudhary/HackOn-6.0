"use client";
import Link from "next/link";

const footerSections = [
  {
    title: "Get to Know Us",
    links: ["About Amazon", "Careers", "Press Releases", "Amazon Science"],
  },
  {
    title: "Connect with Us",
    links: ["Facebook", "Twitter", "Instagram"],
  },
  {
    title: "Make Money with Us",
    links: [
      "Sell on Amazon",
      "Sell under Amazon Accelerator",
      "Protect and Build Your Brand",
      "Amazon Global Selling",
      "Become an Affiliate",
    ],
  },
  {
    title: "Let Us Help You",
    links: [
      "COVID-19 and Amazon",
      "Your Account",
      "Returns Centre",
      "100% Purchase Protection",
      "Amazon App Download",
      "Help",
    ],
  },
];

export default function Footer() {
  return (
    <footer id="site-footer">
      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="w-full bg-amz-blue-light hover:bg-[#485769] text-white text-sm-amz py-3.5 text-center cursor-pointer"
        id="back-to-top"
      >
        Back to top
      </button>

      {/* Main footer */}
      <div className="bg-amz-blue text-white">
        <div className="max-w-amz mx-auto px-4 sm:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-bold text-lg-amz mb-3">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <Link href="/" className="text-sm-amz text-[#DDD] hover:text-white hover:underline">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-[#3A4553]">
          <div className="max-w-amz mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            <div className="flex items-baseline gap-0.5">
              <span className="text-white text-lg font-bold">amazon</span>
              <span className="text-amz-orange text-[10px]">.in</span>
            </div>
            <div className="flex items-center gap-4 text-xxs text-[#999]">
              <span>Conditions of Use & Sale</span>
              <span>Privacy Notice</span>
              <span>Interest-Based Ads</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-amz-dark text-[#999] text-xxs py-4 text-center">
        © 1996-2025, Amazon.com, Inc. or its affiliates
      </div>
    </footer>
  );
}
