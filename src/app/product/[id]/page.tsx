import Link from "next/link";

export default function ProductPage({ params }: { params: { id: string } }) {
  return (
    <div className="max-w-amz mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <nav className="text-xs-amz text-[#565959] mb-4">
        <Link href="/" className="text-amz-link hover:text-amz-link-hover hover:underline">Home</Link>
        <span className="mx-1">›</span>
        <span>Product {params.id}</span>
      </nav>

      <div className="bg-white p-8 text-center">
        <h1 className="text-2xl-amz font-bold text-amz-dark mb-4">Product Detail Page</h1>
        <p className="text-base-amz text-[#565959] mb-6">
          Product ID: <span className="font-mono text-amz-link">{params.id}</span>
        </p>
        <p className="text-sm-amz text-[#565959] mb-4">
          This page will be built in <strong>Phase 2</strong> with:
        </p>
        <ul className="text-sm-amz text-[#565959] space-y-1 inline-block text-left">
          <li>✓ Purchase Confidence Card</li>
          <li>✓ Common Return Insights</li>
          <li>✓ Expectation vs Reality Summary</li>
          <li>✓ Variant Rescue</li>
          <li>✓ Return Simulator</li>
          <li>✓ Second Life Alternative</li>
        </ul>
        <div className="mt-6">
          <Link href="/" className="btn-amz-yellow px-6 py-2">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
