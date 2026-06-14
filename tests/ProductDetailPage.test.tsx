import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

// Setup next/image
jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement> & { fill?: boolean; priority?: boolean }) => {
    const { fill, priority, ...rest } = props;
    return <img {...rest} />;
  },
}));

// Setup next/navigation
jest.mock("next/navigation", () => ({
  useParams: () => ({ id: "prod-002" }),
}));

// Setup next/link
jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

// Setup API calls
jest.mock("@/lib/api", () => ({
  getReturnRisk: jest.fn().mockResolvedValue({
    risk_score: 0.35,
    risk_bucket: "medium",
    top_risk_factors: [
      { factor: "product_return_rate", contribution: 0.20, detail: "Product has a 35% return rate" },
    ],
    recommended_interventions: [
      { type: "size_recommendation", priority: 1, message: "Runs small — consider sizing up." },
    ],
  }),
  getProductSignals: jest.fn().mockResolvedValue({
    product_id: "prod-002",
    category: "clothing",
    overall_return_rate: 0.35,
    return_rate_by_reason: { wrong_size: "0.25" },
    size_issue_rate: 0.25,
    avg_review_sentiment: 0.55,
    description_completeness: 0.5,
    common_complaints: ["Runs small", "Color differs from photo"],
  }),
}));

// Import the page component after setup
import ProductPage from "@/app/product/[id]/page";

describe("Product Detail Page (Phase 2)", () => {
  it("renders the product title", () => {
    render(<ProductPage />);
    const title = screen.getByRole("heading", { name: /Allen Solly Men's Regular Fit T-Shirt/i, level: 1 });
    expect(title).toBeInTheDocument();
  });

  it("renders the breadcrumb navigation", () => {
    render(<ProductPage />);
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Clothing")).toBeInTheDocument();
  });

  it("renders the buy box with Add to Cart button", () => {
    render(<ProductPage />);
    expect(screen.getByText("Add to Cart")).toBeInTheDocument();
    expect(screen.getByText("Buy Now")).toBeInTheDocument();
  });

  it("renders the variant rescue size options for clothing", () => {
    render(<ProductPage />);
    // Size buttons exist — use getAllByText since sizes appear in buttons and label
    expect(screen.getAllByText("S").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("M").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("L").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("XL").length).toBeGreaterThanOrEqual(1);
  });

  it("renders product highlights", () => {
    render(<ProductPage />);
    expect(screen.getByText("About this item")).toBeInTheDocument();
    expect(screen.getByText("Regular fit, crew neck design")).toBeInTheDocument();
  });

  it("renders technical specifications", () => {
    render(<ProductPage />);
    expect(screen.getByText("Technical Details")).toBeInTheDocument();
    expect(screen.getByText("Allen Solly")).toBeInTheDocument();
    expect(screen.getByText("Cotton Blend")).toBeInTheDocument();
  });

  it("displays the seller information", () => {
    render(<ProductPage />);
    const sellerElements = screen.getAllByText(/Allen Solly Official/);
    expect(sellerElements.length).toBeGreaterThanOrEqual(1);
  });

  it("displays In stock status", () => {
    render(<ProductPage />);
    expect(screen.getByText("In stock")).toBeInTheDocument();
  });
});
