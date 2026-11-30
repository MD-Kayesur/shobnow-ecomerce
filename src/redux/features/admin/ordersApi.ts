import { baseApi } from "@/redux/hooks/baseApi";

export type AdminStoreOrder = {
  id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  total: string | number;
  currencyCode: string;
  recipientName: string;
  recipientPhone: string;
  recipientEmail?: string | null;
  createdAt: string;
  city: string;
  addressLine: string;
  user: { id: string; name: string; email: string } | null;
  items: Array<{ productName: string; quantity: number; lineTotal: string | number }>;
};
export type AdminOrdersQuery = { status?: string; search?: string; page?: number; limit?: number };
export type AdminOrderSummary = {
  totalOrders: number;
  paidRevenue: number;
  awaitingConfirmation: number;
  paymentReview: number;
  paymentConfirmed: number;
  readyForDelivery: number;
  cancelled: number;
};
type OrdersPage = { data: AdminStoreOrder[]; meta: { page: number; limit: number; total: number; totalPages: number; hasNextPage: boolean; hasPreviousPage: boolean } };
type ApiResponse<T> = { data: T; message?: string };

export const ordersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAdminOrders: build.query<OrdersPage, AdminOrdersQuery>({
      query: (params) => ({ url: "/admin/orders", params }),
      providesTags: ["Orders"],
    }),
    getAdminOrderSummary: build.query<ApiResponse<AdminOrderSummary>, void>({
      query: () => "/admin/orders/summary",
      providesTags: ["Orders"],
    }),
    confirmOrderCall: build.mutation<ApiResponse<AdminStoreOrder>, string>({
      query: (orderId) => ({ url: `/admin/orders/${orderId}/confirm-call`, method: "POST" }),
      invalidatesTags: ["Orders"],
    }),
    startConfirmedOrder: build.mutation<ApiResponse<AdminStoreOrder>, string>({
      query: (orderId) => ({ url: `/admin/orders/${orderId}/confirm-delivery`, method: "POST", body: {} }),
      invalidatesTags: ["Orders"],
    }),
  }),
});

export const { useGetAdminOrdersQuery, useGetAdminOrderSummaryQuery, useConfirmOrderCallMutation, useStartConfirmedOrderMutation } = ordersApi;
