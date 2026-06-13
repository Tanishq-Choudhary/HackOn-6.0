import Link from "next/link";

export default function OrdersPage() {
  return (
    <div className="max-w-amz mx-auto px-4 py-6" id="orders-page">
      <h1 className="text-3xl-amz font-bold text-amz-dark mb-4">Your Orders</h1>
      <div className="bg-white p-6 text-center">
        <p className="text-base-amz text-[#565959] mb-4">
          Orders page will be built in <strong>Phase 3</strong> with full return flow.
        </p>
        <Link href="/" className="btn-amz-yellow px-6 py-2">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
