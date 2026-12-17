import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FiArrowRight,
  FiMail,
  FiCalendar,
  FiMapPin,
  FiShoppingBag,
  FiCheckCircle,
  FiTruck,
  FiTrash2,
  FiCreditCard,
  FiUser,
} from "react-icons/fi";
import {
  useUserDetails,
  useDeleteUser,
  useUpdateOrderStatus,
  useUpdatePaymentStatus,
} from "@/lib/queries";

const ORDER_STATUS_MAP: Record<string, { label: string; className: string }> = {
  pending: { label: "قيد الانتظار", className: "bg-amber-50 text-amber-700 border border-amber-200" },
  processing: { label: "قيد المعالجة", className: "bg-blue-50 text-blue-700 border border-blue-200" },
  shipped: { label: "تم الشحن", className: "bg-purple-50 text-purple-700 border border-purple-200" },
  delivered: { label: "تم التوصيل", className: "bg-emerald-50 text-emerald-700 border border-emerald-200" },
  cancelled: { label: "ملغي", className: "bg-red-50 text-red-700 border border-red-200" },
};

const PAYMENT_STATUS_MAP: Record<string, { label: string; className: string }> = {
  pending: { label: "معلق", className: "bg-amber-50 text-amber-700 border border-amber-200" },
  paid: { label: "مدفوع", className: "bg-emerald-50 text-emerald-700 border border-emerald-200" },
  failed: { label: "فشل", className: "bg-red-50 text-red-700 border border-red-200" },
};

const DashboardUserDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const currentUserRole = localStorage.getItem("role");

  const { data, isLoading, isError, refetch } = useUserDetails(id || null);
  const deleteUserMutation = useDeleteUser();
  const updateOrderStatusMutation = useUpdateOrderStatus();
  const updatePaymentStatusMutation = useUpdatePaymentStatus();

  const handleDeleteUser = async () => {
    if (!id) return;
    if (!confirm("هل أنت متأكد من حذف هذا المستخدم؟")) return;
    try {
      await deleteUserMutation.mutateAsync(id);
      toast.success("تم حذف المستخدم بنجاح");
      navigate("/dashboard/users", { replace: true });
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "فشل حذف المستخدم");
    }
  };

  const handleOrderStatusChange = async (orderId: string, status: string) => {
    try {
      await updateOrderStatusMutation.mutateAsync({ id: orderId, status });
      await refetch();
      toast.success("تم تحديث حالة الطلب");
    } catch {
      toast.error("فشل تحديث حالة الطلب");
    }
  };

  const handlePaymentStatusChange = async (orderId: string, paymentStatus: string) => {
    try {
      await updatePaymentStatusMutation.mutateAsync({ id: orderId, paymentStatus });
      await refetch();
      toast.success("تم تحديث حالة الدفع");
    } catch {
      toast.error("فشل تحديث حالة الدفع");
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-44 bg-white rounded-xl animate-pulse" />
        <div className="h-36 bg-white rounded-2xl animate-pulse border border-slate-200/70" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-24 bg-white rounded-2xl animate-pulse border border-slate-200/70" />
          ))}
        </div>
        <div className="h-72 bg-white rounded-2xl animate-pulse border border-slate-200/70" />
      </div>
    );
  }

  if (isError || !data?.user) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center shadow-xs space-y-4">
        <p className="text-red-500 text-lg font-bold">تعذر تحميل تفاصيل المستخدم</p>
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => refetch()}
            className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 cursor-pointer"
          >
            إعادة المحاولة
          </button>
          <Link
            to="/dashboard/users"
            className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50"
          >
            العودة للمستخدمين
          </Link>
        </div>
      </div>
    );
  }

  const { user, stats, lastShippingAddress, orders = [] } = data;

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb / Back Action */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/dashboard/users"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <FiArrowRight />
          العودة إلى قائمة المستخدمين
        </Link>

        {currentUserRole === "admin" && user.role !== "admin" && (
          <button
            type="button"
            onClick={handleDeleteUser}
            disabled={deleteUserMutation.isPending}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-bold hover:bg-red-100 transition-colors cursor-pointer disabled:opacity-50"
          >
            <FiTrash2 />
            حذف حساب المستخدم
          </button>
        )}
      </div>

      {/* Hero User Card */}
      <div className="rounded-2xl bg-gradient-to-l from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center text-2xl font-extrabold shrink-0">
              {user.name?.charAt(0)?.toUpperCase() || "?"}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold">{user.name}</h2>
                <span className="font-mono text-xs bg-amber-400/15 text-amber-300 border border-amber-400/20 px-2.5 py-0.5 rounded-full font-bold">
                  #{user._id.slice(-6).toUpperCase()}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300 mt-2">
                <span className="inline-flex items-center gap-1.5">
                  <FiMail className="text-slate-400" />
                  {user.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FiCalendar className="text-slate-400" />
                  انضم في:{" "}
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString("ar-LY", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : "—"}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white/10 border border-white/10 rounded-2xl px-5 py-3 text-right shrink-0">
            <p className="text-[11px] text-slate-300 font-bold">نوع الحساب</p>
            <p className="text-sm font-extrabold text-white mt-0.5">
              {user.role === "admin" ? "مدير" : user.role === "staff" ? "موظف" : "عميل مسجل"}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-500 mb-1">إجمالي الطلبات</p>
            <p className="text-2xl font-extrabold text-slate-900">{stats?.totalOrders || 0}</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <FiShoppingBag className="text-xl" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-500 mb-1">الطلبات المدفوعة</p>
            <p className="text-2xl font-extrabold text-emerald-600">{stats?.paidOrders || 0}</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <FiCheckCircle className="text-xl" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-500 mb-1">تم توصيلها</p>
            <p className="text-2xl font-extrabold text-purple-600">{stats?.deliveredOrders || 0}</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <FiTruck className="text-xl" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-500 mb-1">إجمالي الإنفاق</p>
            <p className="text-2xl font-extrabold text-slate-900">
              {Number(stats?.totalSpent || 0).toFixed(2)}{" "}
              <span className="text-xs font-bold text-slate-400">ر.س</span>
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <FiCreditCard className="text-xl" />
          </div>
        </div>
      </div>

      {/* Info Cards: Account Info + Last Shipping Address */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <FiUser className="text-slate-500" />
            معلومات الحساب
          </h3>
          <div className="divide-y divide-slate-100 text-sm">
            <div className="flex justify-between py-2.5">
              <span className="text-slate-500">الاسم الكامل</span>
              <span className="font-bold text-slate-900">{user.name}</span>
            </div>
            <div className="flex justify-between py-2.5">
              <span className="text-slate-500">البريد الإلكتروني</span>
              <span className="font-bold text-slate-900" dir="ltr">{user.email}</span>
            </div>
            <div className="flex justify-between py-2.5">
              <span className="text-slate-500">معرف المستخدم</span>
              <span className="font-mono text-xs text-slate-700">{user._id}</span>
            </div>
            <div className="flex justify-between py-2.5">
              <span className="text-slate-500">تاريخ التسجيل</span>
              <span className="font-semibold text-slate-700">
                {user.createdAt ? new Date(user.createdAt).toLocaleDateString("ar-LY") : "—"}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <FiMapPin className="text-slate-500" />
            عنوان الشحن الأخير
          </h3>
          {lastShippingAddress ? (
            <div className="divide-y divide-slate-100 text-sm">
              <div className="flex justify-between py-2.5">
                <span className="text-slate-500">الشارع</span>
                <span className="font-bold text-slate-900">{lastShippingAddress.street}</span>
              </div>
              <div className="flex justify-between py-2.5">
                <span className="text-slate-500">المدينة</span>
                <span className="font-bold text-slate-900">{lastShippingAddress.city}</span>
              </div>
              <div className="flex justify-between py-2.5">
                <span className="text-slate-500">الرمز البريدي</span>
                <span className="font-mono font-bold text-slate-900">{lastShippingAddress.postalCode}</span>
              </div>
              <div className="flex justify-between py-2.5">
                <span className="text-slate-500">الدولة</span>
                <span className="font-bold text-slate-900">{lastShippingAddress.country}</span>
              </div>
            </div>
          ) : (
            <div className="text-center py-10 bg-slate-50/70 rounded-xl border border-dashed border-slate-200 text-sm text-slate-400">
              لا يوجد عنوان شحن مسجل حتى الآن
            </div>
          )}
        </div>
      </div>

      {/* Orders History */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              سجل طلبات المستخدم ({orders.length})
            </h3>
            <p className="text-xs text-slate-400">
              يمكنك تحديث حالة الطلب أو تأكيد حالة الدفع مباشرة
            </p>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-14 bg-slate-50/70 rounded-xl border border-dashed border-slate-200 text-sm text-slate-400 font-bold">
            لا توجد طلبات لهذا المستخدم حتى الآن
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order: any) => {
              const oStatus = ORDER_STATUS_MAP[order.status] || ORDER_STATUS_MAP.pending;
              const pStatus = PAYMENT_STATUS_MAP[order.paymentStatus] || PAYMENT_STATUS_MAP.pending;
              const isCash = order.paymentMethod === "cash";

              return (
                <div
                  key={order._id}
                  className="border border-slate-200/80 rounded-2xl p-4 sm:p-5 space-y-4 hover:border-slate-300 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-bold bg-slate-100 text-slate-800 px-3 py-1 rounded-lg">
                        #{order._id.slice(-6).toUpperCase()}
                      </span>
                      <span className="text-xs text-slate-500">
                        {new Date(order.createdAt).toLocaleDateString("ar-LY", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          isCash
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                            : "bg-indigo-50 text-indigo-700 border border-indigo-100"
                        }`}
                      >
                        {isCash ? "نقدي عند التوصيل" : "Stripe"}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={order.paymentStatus}
                        onChange={(e) => handlePaymentStatusChange(order._id, e.target.value)}
                        disabled={updatePaymentStatusMutation.isPending}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold focus:outline-none cursor-pointer ${pStatus.className}`}
                      >
                        {Object.entries(PAYMENT_STATUS_MAP).map(([key, val]) => (
                          <option key={key} value={key} className="bg-white text-slate-900">
                            الدفع: {val.label}
                          </option>
                        ))}
                      </select>

                      <select
                        value={order.status}
                        onChange={(e) => handleOrderStatusChange(order._id, e.target.value)}
                        disabled={updateOrderStatusMutation.isPending}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold focus:outline-none cursor-pointer ${oStatus.className}`}
                      >
                        {Object.entries(ORDER_STATUS_MAP).map(([key, val]) => (
                          <option key={key} value={key} className="bg-white text-slate-900">
                            الطلب: {val.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {order.items?.map((item: any, idx: number) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-3 bg-slate-50 rounded-xl p-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={item.product?.image || "/shop.png"}
                            alt={item.product?.title || ""}
                            className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-900 truncate">
                              {item.product?.title || "منتج"}
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              الكمية: {item.quantity} • {item.color} • {item.size}
                            </p>
                          </div>
                        </div>
                        <span className="text-sm font-extrabold text-slate-900 whitespace-nowrap">
                          {(item.price * item.quantity).toFixed(2)} ر.س
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                    {order.shippingAddress && (
                      <p className="text-xs text-slate-500 flex items-center gap-1.5">
                        <FiMapPin className="text-slate-400" />
                        {order.shippingAddress.street}، {order.shippingAddress.city}،{" "}
                        {order.shippingAddress.country}
                      </p>
                    )}
                    <div className="mr-auto text-sm">
                      <span className="text-slate-500 font-bold ml-2">الإجمالي:</span>
                      <span className="text-base font-extrabold text-slate-900">
                        {Number(order.totalAmount || 0).toFixed(2)} ر.س
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardUserDetails;
