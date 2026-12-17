import { useState } from "react";
import { useOrders, useUpdateOrderStatus, useUpdatePaymentStatus } from "@/lib/queries";
import { toast } from "react-toastify";
import { FiSearch, FiEye, FiCheck, FiMapPin } from "react-icons/fi";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const STATUS_MAP: Record<string, { label: string; bg: string; text: string }> = {
  pending: { label: "قيد الانتظار", bg: "bg-amber-50 border border-amber-100", text: "text-amber-700" },
  processing: { label: "قيد المعالجة", bg: "bg-blue-50 border border-blue-100", text: "text-blue-700" },
  shipped: { label: "تم الشحن", bg: "bg-purple-50 border border-purple-100", text: "text-purple-700" },
  delivered: { label: "تم التوصيل", bg: "bg-emerald-50 border border-emerald-100", text: "text-emerald-700" },
  cancelled: { label: "ملغي", bg: "bg-red-50 border border-red-100", text: "text-red-700" },
};

const PAYMENT_STATUS_MAP: Record<string, { label: string; bg: string; text: string }> = {
  pending: { label: "قيد الانتظار", bg: "bg-amber-50 border border-amber-100", text: "text-amber-700" },
  paid: { label: "مدفوع", bg: "bg-emerald-50 border border-emerald-100", text: "text-emerald-700" },
  failed: { label: "فشل", bg: "bg-red-50 border border-red-100", text: "text-red-700" },
};

interface OrderItem {
  product: {
    _id: string;
    title: string;
    image: string;
    price: number;
  };
  quantity: number;
  price: number;
  color: string;
  size: string;
}

interface Order {
  _id: string;
  user: { _id: string; name: string; email: string };
  items: OrderItem[];
  totalAmount: number;
  status: string;
  paymentStatus: string;
  paymentMethod?: string;
  createdAt: string;
  shippingAddress: {
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
}

const DashboardOrders = () => {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const { data, isLoading, isError, refetch } = useOrders({
    page,
    limit: 10,
    status: status || undefined,
    paymentStatus: paymentStatus || undefined,
    paymentMethod: paymentMethod || undefined,
    search: search || undefined,
  });

  const updateStatusMutation = useUpdateOrderStatus();
  const updatePaymentMutation = useUpdatePaymentStatus();

  const handleSearch = () => {
    setSearch(searchInput);
    setPage(1);
  };

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      await updateStatusMutation.mutateAsync({ id: orderId, status: newStatus });
      toast.success("تم تحديث حالة الطلب بنجاح");
    } catch {
      toast.error("فشل في تحديث حالة الطلب");
    }
  };

  const handlePaymentStatusChange = async (orderId: string, newPaymentStatus: string) => {
    try {
      await updatePaymentMutation.mutateAsync({
        id: orderId,
        paymentStatus: newPaymentStatus,
      });
      toast.success(
        newPaymentStatus === "paid"
          ? "تم تأكيد الدفع بنجاح"
          : "تم تحديث حالة الدفع بنجاح"
      );
    } catch {
      toast.error("فشل في تحديث حالة الدفع");
    }
  };

  const resetFilters = () => {
    setStatus("");
    setPaymentStatus("");
    setPaymentMethod("");
    setSearch("");
    setSearchInput("");
    setPage(1);
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6">
        {/* Filters */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 mb-6">
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              placeholder="بحث باسم العميل، البريد أو رقم الطلب..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="w-full pr-4 pl-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-slate-900 focus:bg-white transition-colors"
            />
            <FiSearch
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer hover:text-slate-800"
              onClick={handleSearch}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
              className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-slate-900"
            >
              <option value="">كل حالات الطلب</option>
              {Object.entries(STATUS_MAP).map(([key, val]) => (
                <option key={key} value={key}>
                  {val.label}
                </option>
              ))}
            </select>

            <select
              value={paymentStatus}
              onChange={(e) => {
                setPaymentStatus(e.target.value);
                setPage(1);
              }}
              className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-slate-900"
            >
              <option value="">كل حالات الدفع</option>
              {Object.entries(PAYMENT_STATUS_MAP).map(([key, val]) => (
                <option key={key} value={key}>
                  {val.label}
                </option>
              ))}
            </select>

            <select
              value={paymentMethod}
              onChange={(e) => {
                setPaymentMethod(e.target.value);
                setPage(1);
              }}
              className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-slate-900"
            >
              <option value="">كل طرق الدفع</option>
              <option value="cash">الدفع عند التوصيل</option>
              <option value="stripe">Stripe</option>
            </select>

            {(status || paymentStatus || paymentMethod || search) && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs text-red-600 font-bold px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 transition-colors cursor-pointer"
              >
                إعادة تعيين
              </button>
            )}
          </div>
        </div>

        {/* Table */}
        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-16 bg-slate-100 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : isError ? (
          <div className="text-center py-16">
            <p className="text-red-500 text-lg font-bold mb-4">حدث خطأ في تحميل الطلبات</p>
            <button
              type="button"
              onClick={() => refetch()}
              className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 cursor-pointer"
            >
              إعادة المحاولة
            </button>
          </div>
        ) : !data || !data.orders || data.orders.length === 0 ? (
          <div className="text-center py-16 bg-slate-50/70 rounded-xl border border-dashed border-slate-200">
            <p className="text-slate-500 text-base font-bold">لا توجد طلبات مطابقة</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/60">
                    <th className="text-right py-3.5 px-3 text-xs font-bold text-slate-500">رقم الطلب</th>
                    <th className="text-right py-3.5 px-3 text-xs font-bold text-slate-500">العميل</th>
                    <th className="text-right py-3.5 px-3 text-xs font-bold text-slate-500">المنتجات</th>
                    <th className="text-right py-3.5 px-3 text-xs font-bold text-slate-500">المبلغ</th>
                    <th className="text-right py-3.5 px-3 text-xs font-bold text-slate-500">طريقة الدفع</th>
                    <th className="text-right py-3.5 px-3 text-xs font-bold text-slate-500">حالة الدفع</th>
                    <th className="text-right py-3.5 px-3 text-xs font-bold text-slate-500">حالة الطلب</th>
                    <th className="text-right py-3.5 px-3 text-xs font-bold text-slate-500">التاريخ</th>
                    <th className="text-right py-3.5 px-3 text-xs font-bold text-slate-500">تفاصيل</th>
                  </tr>
                </thead>
                <tbody>
                  {data.orders.map((order: Order) => {
                    const isCash = order.paymentMethod === "cash";
                    const paymentInfo =
                      PAYMENT_STATUS_MAP[order.paymentStatus] || PAYMENT_STATUS_MAP.pending;

                    return (
                      <tr
                        key={order._id}
                        className="border-b border-slate-100 hover:bg-slate-50/60 transition-colors"
                      >
                        <td className="py-3.5 px-3">
                          <span className="text-xs font-mono font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg">
                            #{order._id.slice(-6).toUpperCase()}
                          </span>
                        </td>
                        <td className="py-3.5 px-3">
                          <div>
                            <p className="text-sm font-bold text-slate-900">
                              {order.user?.name || "غير معروف"}
                            </p>
                            <p className="text-xs text-slate-400">{order.user?.email}</p>
                          </div>
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="flex items-center gap-1">
                            {order.items.slice(0, 2).map((item, i) => (
                              <img
                                key={i}
                                src={item.product?.image || "/shop.png"}
                                alt=""
                                className="w-9 h-9 rounded-lg object-cover border border-slate-200"
                              />
                            ))}
                            {order.items.length > 2 && (
                              <span className="text-xs text-slate-500 font-bold mr-1">
                                +{order.items.length - 2}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3.5 px-3">
                          <span className="font-extrabold text-sm text-slate-900">
                            {Number(order.totalAmount || 0).toFixed(2)} ر.س
                          </span>
                        </td>
                        <td className="py-3.5 px-3">
                          {isCash ? (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full">
                              نقدي عند التوصيل
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-full">
                              Stripe
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="flex items-center gap-1.5">
                            <select
                              value={order.paymentStatus}
                              onChange={(e) =>
                                handlePaymentStatusChange(order._id, e.target.value)
                              }
                              disabled={updatePaymentMutation.isPending}
                              className={`px-2.5 py-1 rounded-lg text-xs font-bold focus:outline-none cursor-pointer disabled:opacity-50 ${paymentInfo.bg} ${paymentInfo.text}`}
                            >
                              {Object.entries(PAYMENT_STATUS_MAP).map(([key, val]) => (
                                <option key={key} value={key} className="bg-white text-slate-900">
                                  {val.label}
                                </option>
                              ))}
                            </select>
                            {isCash && order.paymentStatus !== "paid" && (
                              <button
                                type="button"
                                onClick={() => handlePaymentStatusChange(order._id, "paid")}
                                disabled={updatePaymentMutation.isPending}
                                title="تأكيد استلام المبلغ نقداً"
                                className="p-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors cursor-pointer disabled:opacity-50"
                              >
                                <FiCheck className="text-xs" />
                              </button>
                            )}
                          </div>
                        </td>
                        <td className="py-3.5 px-3">
                          <select
                            value={order.status}
                            onChange={(e) => handleStatusChange(order._id, e.target.value)}
                            disabled={updateStatusMutation.isPending}
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold focus:outline-none cursor-pointer disabled:opacity-50 ${
                              (STATUS_MAP[order.status] || STATUS_MAP.pending).bg
                            } ${(STATUS_MAP[order.status] || STATUS_MAP.pending).text}`}
                          >
                            {Object.entries(STATUS_MAP).map(([key, val]) => (
                              <option key={key} value={key} className="bg-white text-slate-900">
                                {val.label}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3.5 px-3">
                          <span className="text-xs text-slate-500 whitespace-nowrap">
                            {new Date(order.createdAt).toLocaleDateString("ar-LY", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          </span>
                        </td>
                        <td className="py-3.5 px-3">
                          <button
                            type="button"
                            onClick={() => setSelectedOrder(order)}
                            className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                            title="عرض تفاصيل الطلب"
                          >
                            <FiEye />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {data.totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-6">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold disabled:opacity-40 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  السابق
                </button>
                {Array.from({ length: data.totalPages }).map((_, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={`w-9 h-9 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      page === i + 1
                        ? "bg-slate-900 text-white"
                        : "border border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
                  disabled={page === data.totalPages}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold disabled:opacity-40 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  التالي
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Order Details Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={(open) => !open && setSelectedOrder(null)}>
        {selectedOrder && (
          <DialogContent className="max-w-lg bg-white rounded-2xl border-none p-6">
            <DialogHeader className="pb-4 border-b border-slate-100">
              <DialogTitle className="text-lg font-bold text-slate-900">
                تفاصيل الطلب #{selectedOrder._id.slice(-6).toUpperCase()}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div className="bg-slate-50 rounded-xl p-4 text-sm space-y-1.5">
                <p className="font-bold text-slate-900">
                  العميل: {selectedOrder.user?.name || "غير معروف"}
                </p>
                <p className="text-xs text-slate-500">{selectedOrder.user?.email}</p>
                {selectedOrder.shippingAddress && (
                  <p className="text-xs text-slate-600 flex items-center gap-1.5 pt-1">
                    <FiMapPin className="text-slate-400 shrink-0" />
                    {selectedOrder.shippingAddress.street}،{" "}
                    {selectedOrder.shippingAddress.city}،{" "}
                    {selectedOrder.shippingAddress.postalCode}،{" "}
                    {selectedOrder.shippingAddress.country}
                  </p>
                )}
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto">
                {selectedOrder.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-3 p-3 border border-slate-100 rounded-xl"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.product?.image || "/shop.png"}
                        alt={item.product?.title || ""}
                        className="w-11 h-11 rounded-lg object-cover border border-slate-100"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">
                          {item.product?.title || "منتج"}
                        </p>
                        <p className="text-xs text-slate-500">
                          الكمية: {item.quantity} • {item.color} • {item.size}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-slate-900 whitespace-nowrap">
                      {(item.price * item.quantity).toFixed(2)} ر.س
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <span className="text-sm font-bold text-slate-500">الإجمالي</span>
                <span className="text-lg font-extrabold text-slate-900">
                  {Number(selectedOrder.totalAmount || 0).toFixed(2)} ر.س
                </span>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
};

export default DashboardOrders;