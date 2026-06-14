"use client";
import Link from "next/link";
import Image from "next/image";

const footerSections = [
  {
    title: "Get to Know Us",
    links: [
      { label: "About Amazon", href: "/" },
      { label: "Careers", href: "/" },
      { label: "Press Releases", href: "/" },
      { label: "Amazon Science", href: "/" },
    ],
  },
  {
    title: "Connect with Us",
    links: [
      { label: "Facebook", href: "/" },
      { label: "Twitter", href: "/" },
      { label: "Instagram", href: "/" },
    ],
  },
  {
    title: "Make Money with Us",
    links: [
      { label: "Sell on Amazon", href: "/" },
      { label: "Project Insight Dashboard", href: "/seller" },
      { label: "Sell under Amazon Accelerator", href: "/" },
      { label: "Protect and Build Your Brand", href: "/" },
      { label: "Amazon Global Selling", href: "/" },
      { label: "Become an Affiliate", href: "/" },
    ],
  },
  {
    title: "Let Us Help You",
    links: [
      { label: "COVID-19 and Amazon", href: "/" },
      { label: "Your Account", href: "/" },
      { label: "Returns Centre", href: "/returns" },
      { label: "100% Purchase Protection", href: "/" },
      { label: "Amazon App Download", href: "/" },
      { label: "Help", href: "/" },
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
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm-amz text-[#DDD] hover:text-white hover:underline">
                      {link.label}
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
            <div className="flex items-end mt-1">
              <Image src="/images/logo.png" alt="Amazon Logo" width={85} height={26} className="object-contain" />
              <span className="text-amz-orange text-[10px] ml-0.5 mb-1.5 font-bold"></span>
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
