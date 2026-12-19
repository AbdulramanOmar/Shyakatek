import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchProducts,
  fetchFilterOptions,
  fetchHomeSections,
  fetchProductById,
  addProduct,
  updateProduct,
  deleteProduct,
  addProductReview,
  createOrder,
  fetchMyOrders,
  fetchAllOrders,
  updateOrderStatus,
  updateOrderPaymentStatus,
  createCheckoutSession,
  verifyPayment,
  getPaymentStatus,
  fetchAllPayments,
  fetchProfile,
  fetchUsersList,
  fetchUserDetails,
  addStaffMember,
  deleteUserById,
  fetchDashboardStats,
} from "./api";
import type { ProductFilters, OrderFilters, PaymentFilters, UsersFilter } from "./api";

// =================== Products ===================

export const useProducts = (filters: ProductFilters = {}) => {
  return useQuery({
    queryKey: ["products", filters],
    queryFn: () => fetchProducts(filters),
    staleTime: 60 * 1000,
  });
};

export const useFilterOptions = () => {
  return useQuery({
    queryKey: ["filterOptions"],
    queryFn: fetchFilterOptions,
    staleTime: 5 * 60 * 1000,
  });
};

export const useHomeSections = () => {
  return useQuery({
    queryKey: ["homeSections"],
    queryFn: fetchHomeSections,
    staleTime: 60 * 1000,
  });
};

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ["products", id],
    queryFn: () => fetchProductById(id),
    enabled: !!id,
    staleTime: 60 * 1000,
  });
};

export const useAddProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["homeSections"] });
      queryClient.invalidateQueries({ queryKey: ["filterOptions"] });
      queryClient.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
};

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["homeSections"] });
      queryClient.invalidateQueries({ queryKey: ["filterOptions"] });
      queryClient.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
};

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["homeSections"] });
      queryClient.invalidateQueries({ queryKey: ["filterOptions"] });
      queryClient.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
};

export const useAddProductReview = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reviewData }: { id: string; reviewData: { rating: number; comment: string } }) =>
      addProductReview(id, reviewData),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["products", variables.id] });
    },
  });
};

// =================== Orders ===================

export const useMyOrders = () => {
  return useQuery({
    queryKey: ["myOrders"],
    queryFn: fetchMyOrders,
  });
};

export const useOrders = (filters: OrderFilters = {}) => {
  return useQuery({
    queryKey: ["orders", filters],
    queryFn: () => fetchAllOrders(filters),
  });
};

export const useCreateOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myOrders"] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
};

export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      updateOrderStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["payments"] });
      queryClient.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
};

export const useUpdatePaymentStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, paymentStatus }: { id: string; paymentStatus: string }) =>
      updateOrderPaymentStatus(id, paymentStatus),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["myOrders"] });
      queryClient.invalidateQueries({ queryKey: ["payments"] });
      queryClient.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
};

// =================== Payments (Stripe) ===================

export const useCreateCheckoutSession = () => {
  return useMutation({
    mutationFn: createCheckoutSession,
  });
};

export const useVerifyPayment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: verifyPayment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["myOrders"] });
      queryClient.invalidateQueries({ queryKey: ["payments"] });
      queryClient.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
};

export const usePaymentStatus = (orderId: string) => {
  return useQuery({
    queryKey: ["paymentStatus", orderId],
    queryFn: () => getPaymentStatus(orderId),
    enabled: !!orderId,
  });
};

export const useAllPayments = (filters: PaymentFilters = {}) => {
  return useQuery({
    queryKey: ["payments", filters],
    queryFn: () => fetchAllPayments(filters),
  });
};

// =================== Profile & Users ===================

export const useProfile = () => {
  const token = localStorage.getItem("token");
  return useQuery({
    queryKey: ["profile"],
    queryFn: fetchProfile,
    enabled: !!token,
  });
};

export const useUsersList = (filters: UsersFilter = {}) => {
  return useQuery({
    queryKey: ["users", filters],
    queryFn: () => fetchUsersList(filters),
  });
};

export const useUserDetails = (id: string | null) => {
  return useQuery({
    queryKey: ["userDetails", id],
    queryFn: () => fetchUserDetails(id!),
    enabled: !!id,
  });
};

export const useAddStaff = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addStaffMember,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      queryClient.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteUserById,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      queryClient.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
};

// =================== Dashboard ===================

export const useDashboardStats = () => {
  return useQuery({
    queryKey: ["dashboardStats"],
    queryFn: fetchDashboardStats,
  });
};
