import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp, LoaderCircle, ShoppingBag } from "lucide-react";
import { useGetMyOrdersQuery } from "@/redux/features/storefront/storefrontApi";

const statusLabel = (status: string) => status.replace(/_/g, " ").toLowerCase().replace(/(^|\s)\w/g, (value: string) => value.toUpperCase());

const UserOrdersPage = () => {
  const { data, isLoading, isError } = useGetMyOrdersQuery();
  const [activeTab, setActiveTab] = useState<"all" | "active" | "delivered">("all");
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const orders = data?.data || [];

  const filteredOrders = useMemo(() => orders.filter((order) => {
    if (activeTab === "delivered") return order.status === "DELIVERY_CONFIRMED";
    if (activeTab === "active") return order.status !== "DELIVERY_CONFIRMED" && order.status !== "CANCELLED";
    return true;
  }), [orders, activeTab]);

  const deliveredCount = orders.filter((order) => order.status === "DELIVERY_CONFIRMED").length;
  const activeCount = orders.filter((order) => order.status !== "DELIVERY_CONFIRMED" && order.status !== "CANCELLED").length;

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2.5">
            <ShoppingBag className="w-7 h-7 text-primary" /> My Orders
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Live orders from your account.</p>
        </div>
        <div className="flex items-center p-1 bg-gray-100 dark:bg-gray-800 rounded-xl text-xs font-bold">
          {(["all", "active", "delivered"] as const).map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-3.5 py-1.5 rounded-lg ${activeTab === tab ? "bg-primary text-white" : "text-gray-600 dark:text-gray-300"}`}>
              {tab === "all" ? `All (${orders.length})` : tab === "active" ? `Active (${activeCount})` : `Delivered (${deliveredCount})`}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="p-12 text-center text-gray-500"><LoaderCircle className="mx-auto mb-2 h-6 w-6 animate-spin" />Loading orders...</div>
      ) : isError ? (
        <div className="p-12 text-center text-red-600 bg-white dark:bg-[#141A24] rounded-2xl">Could not load your orders.</div>
      ) : filteredOrders.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-[#141A24] rounded-2xl border border-gray-200 dark:border-gray-800">
          <ShoppingBag className="mx-auto h-10 w-10 text-gray-300" />
          <p className="mt-3 font-bold text-gray-900 dark:text-white">No {activeTab === "all" ? "" : activeTab} orders</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const expanded = expandedOrder === order.id;
            const date = new Date(order.createdAt).toLocaleDateString("en-BD", { day: "numeric", month: "short", year: "numeric" });
            return (
              <article key={order.id} className="rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-[#141A24] overflow-hidden">
                <button type="button" onClick={() => setExpandedOrder(expanded ? null : order.id)} className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <strong className="text-base sm:text-lg text-gray-900 dark:text-white">Order #{order.orderNumber}</strong>
                      <span className="rounded-full bg-pink-100 px-2.5 py-0.5 text-xs font-bold text-primary">{statusLabel(order.status)}</span>
                    </div>
                    <p className="mt-1 text-xs text-gray-500">{date} · {order.items.length} product(s)</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right"><span className="block text-xs text-gray-400">Total</span><strong className="text-gray-900 dark:text-white">৳{Number(order.total).toLocaleString("en-BD")}</strong></div>
                    {expanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </div>
                </button>
                {expanded && (
                  <div className="border-t border-gray-100 dark:border-gray-800 p-5 sm:p-6 space-y-4">
                    <div className="divide-y divide-gray-100 dark:divide-gray-800 rounded-xl border border-gray-200/60 dark:border-gray-800">
                      {order.items.map((item, index) => (
                        <div key={`${order.id}-${index}`} className="flex items-center justify-between gap-3 p-3 text-sm">
                          <div><p className="font-bold text-gray-900 dark:text-white">{item.productName}</p>{item.variantName && <p className="text-xs text-gray-500">{item.variantName} · Qty: {item.quantity}</p>}</div>
                          <strong>৳{Number(item.lineTotal).toLocaleString("en-BD")}</strong>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap justify-between gap-3 text-xs text-gray-500">
                      <span>Payment: {statusLabel(order.paymentMethod)} ({statusLabel(order.paymentStatus)})</span>
                      <strong className="text-primary">Total: ৳{Number(order.total).toLocaleString("en-BD")}</strong>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default UserOrdersPage;
