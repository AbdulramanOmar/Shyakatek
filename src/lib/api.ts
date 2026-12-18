import axios from "axios";

const API_URL = "https://shop.akarstudio.store/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle expired/invalid tokens globally (skip auth endpoints)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const requestUrl = error.config?.url || "";
    const isAuthRequest = requestUrl.includes("/auth/");

    if (error.response?.status === 401 && !isAuthRequest) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("role");

      const currentPath = window.location.pathname;
      if (
        currentPath.startsWith("/dashboard") &&
        currentPath !== "/dashboard/login"
      ) {
        window.location.href = "/dashboard/login";
      } else if (
        currentPath === "/profile" ||
        currentPath === "/checkout" ||
        currentPath === "/my-orders"
      ) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  },
);

// =================== Products ===================

export interface ProductFilters {
  page?: number;
  limit?: number;
  search?: string;
  color?: string;
  size?: string;
  category?: string;
  hasDiscount?: boolean;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
  sortOrder?: string;
}

export const fetchHomeSections = async () => {
  const response = await api.get("/products/home-sections");
  return response.data;
};

export const fetchProducts = async (filters: ProductFilters = {}) => {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "" && value !== null) {
      params.append(key, String(value));
    }
  });
  const response = await api.get(`/products?${params.toString()}`);
  return response.data;
};

export const fetchFilterOptions = async () => {
  const response = await api.get("/products/filters");
  return response.data;
};

export const fetchProductById = async (id: string) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

export const addProduct = async (formData: FormData) => {
  const response = await api.post("/products", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const updateProduct = async ({
  id,
  formData,
}: {
  id: string;
  formData: FormData;
}) => {
  const response = await api.put(`/products/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const deleteProduct = async (id: string) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};

export const addProductReview = async (
  id: string,
  reviewData: { rating: number; comment: string },
) => {
  const response = await api.post(`/products/${id}/reviews`, reviewData);
  return response.data;
};

// =================== Orders ===================

export interface OrderFilters {
  page?: number;
  limit?: number;
  status?: string;
  paymentStatus?: string;
  paymentMethod?: string;
  search?: string;
}

export const createOrder = async (orderData: any) => {
  const response = await api.post("/orders", orderData);
  return response.data;
};

export const fetchMyOrders = async () => {
  const response = await api.get("/orders/myorders");
  return response.data;
};

export const fetchAllOrders = async (filters: OrderFilters = {}) => {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "" && value !== null) {
      params.append(key, String(value));
    }
  });
  const response = await api.get(`/orders?${params.toString()}`);
  return response.data;
};

export const updateOrderStatus = async (id: string, status: string) => {
  const response = await api.put(`/orders/${id}/status`, { status });
  return response.data;
};

export const updateOrderPaymentStatus = async (
  id: string,
  paymentStatus: string,
) => {
  const response = await api.put(`/orders/${id}/payment-status`, {
    paymentStatus,
  });
  return response.data;
};

// =================== Payments (Stripe) ===================

export const createCheckoutSession = async (orderId: string) => {
  const response = await api.post("/payments/create-checkout-session", {
    orderId,
  });
  return response.data; // { url, sessionId }
};

// Verify payment after Stripe redirect (no webhooks)
export const verifyPayment = async (sessionId: string) => {
  const response = await api.post("/payments/verify", { sessionId });
  return response.data;
};

export const getPaymentStatus = async (orderId: string) => {
  const response = await api.get(`/payments/status/${orderId}`);
  return response.data;
};

export interface PaymentFilters {
  page?: number;
  limit?: number;
  status?: string;
  paymentMethod?: string;
}

export const fetchAllPayments = async (filters: PaymentFilters = {}) => {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "" && value !== null) {
      params.append(key, String(value));
    }
  });
  const response = await api.get(`/payments?${params.toString()}`);
  return response.data;
};

// =================== Users/Profile ===================

export const fetchProfile = async () => {
  const response = await api.get("/users/profile");
  return response.data;
};

export interface UsersFilter {
  type?: "staff" | "users";
  search?: string;
}

export const fetchUsersList = async (filters: UsersFilter = {}) => {
  const params = new URLSearchParams();
  if (filters.type) params.append("type", filters.type);
  if (filters.search) params.append("search", filters.search);
  const query = params.toString();
  const response = await api.get(`/users${query ? `?${query}` : ""}`);
  return response.data;
};

export const fetchUserDetails = async (id: string) => {
  const response = await api.get(`/users/${id}/details`);
  return response.data;
};

export const addStaffMember = async (staffData: {
  name: string;
  email: string;
  password: string;
  role: string;
}) => {
  const response = await api.post("/users/staff", staffData);
  return response.data;
};

export const deleteUserById = async (id: string) => {
  const response = await api.delete(`/users/${id}`);
  return response.data;
};

// =================== Dashboard ===================

export const fetchDashboardStats = async () => {
  const response = await api.get("/dashboard/stats");
  return response.data;
};

export default api;
