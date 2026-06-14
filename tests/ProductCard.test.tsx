import { render, screen } from '@testing-library/react'
import ProductCard from '@/components/product/ProductCard'

// Setup product data
const testProduct = {
    id: "prod-001",
    name: "Test Earbuds",
    category: "Electronics",
    price: 1299,
    rating: 4.1,
    reviewCount: 42584,
    image: "/images/products/prod-001.jpg",
    prime: true,
    deliveryDate: "Tomorrow",
    confidenceScore: 92,
    seller: "Test Seller",
}

describe('ProductCard', () => {
  it('renders product details correctly', () => {
    render(<ProductCard product={testProduct} />)
    
    expect(screen.getByText('Test Earbuds')).toBeInTheDocument()
    expect(screen.getByText('1,299')).toBeInTheDocument()
    // Confidence badge intentionally removed from homepage cards
    expect(screen.getByText('prime')).toBeInTheDocument()
  })
})
