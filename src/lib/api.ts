import axios from "axios";
import { API_BASE_URL } from "./constants";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000, // 60s timeout for cold starts
  headers: {
    "Content-Type": "application/json",
  },
});

// Return prevention score
export async function getReturnRisk(
  customerId: string,
  productId: string,
  context: "browse" | "cart_add" | "checkout" = "browse"
) {
  const { data } = await api.post("/api/v1/prevention/score", {
    customer_id: customerId,
    product_id: productId,
    context,
  });
  return data;
}

// Product signals
export async function getProductSignals(productId: string) {
  try {
    const { data } = await api.get(`/api/v1/prevention/product-signals/${productId}`);
    return data;
  } catch (err: unknown) {
    if (axios.isAxiosError(err) && err.response?.status === 404) return null;
    throw err;
  }
}

// Prevention analytics
export async function getAnalytics() {
  const { data } = await api.get("/api/v1/prevention/analytics");
  return data;
}

// AI Grading
export async function gradeProduct(
  productId: string,
  category: string,
  images: File[],
  description?: string
) {
  const formData = new FormData();
  formData.append("product_id", productId);
  formData.append("product_category", category);
  for (const img of images) {
    formData.append("images", img);
  }
  if (description) {
    formData.append("text_description", description);
  }
  const { data } = await api.post("/api/v1/grading/assess", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

// Routing decision
export async function routeProduct(returnData: {
  return_id: string;
  product_id: string;
  return_reason: string;
  product_category: string;
  original_price: number;
  product_age_days: number;
  condition_grade?: string;
}) {
  const { data } = await api.post("/api/v1/routing/decide", returnData);
  return data;
}

// Override routing
export async function overrideRouting(
  decisionId: string,
  newRoute: string,
  reason: string
) {
  const { data } = await api.post(
    `/api/v1/routing/decisions/${decisionId}/override`,
    { new_route: newRoute, reason }
  );
  return data;
}

// Health check
export async function healthCheck() {
  const { data } = await api.get("/health");
  return data;
}

export default api;
