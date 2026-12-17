import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useProfile, useMyOrders } from "../lib/queries";
import {
  FaUser,
  FaBoxOpen,
  FaShoppingBag,
  FaMapMarkerAlt,
  FaIdCard,
  FaSignOutAlt,
  FaSpinner,
  FaCreditCard,
  FaEdit,
  FaSave,
  FaLock,
} from "react-icons/fa";
import { toast } from "react-toastify";

const statusColors: Record<string, { bg: string; text: string; label: string }> = {
  pending: { bg: "bg-amber-100", text: "text-amber-700", label: "قيد الانتظار" },
  processing: { bg: "bg-blue-100", text: "text-blue-700", label: "قيد المعالجة" },
  shipped: { bg: "bg-purple-100", text: "text-purple-700", label: "تم الشحن" },
  delivered: { bg: "bg-emerald-100", text: "text-emerald-700", label: "تم التوصيل" },
  cancelled: { bg: "bg-red-100", text: "text-red-700", label: "ملغي" },
};

const paymentStatusColors: Record<string, { bg: string; text: string; label: string }> = {
  pending: { bg: "bg-amber-100", text: "text-amber-700", label: "لم يُدفع" },
  paid: { bg: "bg-emerald-100", text: "text-emerald-700", label: "مدفوع" },
  failed: { bg: "bg-red-100", text: "text-red-700", label: "فشل الدفع" },
};

const tabs = [
  { id: "profile", label: "الملف الشخصي", icon: FaUser },
  { id: "orders", label: "طلباتي", icon: FaBoxOpen },
  { id: "purchases", label: "مشترياتي", icon: FaShoppingBag },
  { id: "address", label: "العنوان", icon: FaMapMarkerAlt },
  { id: "card", label: "البطاقة", icon: FaIdCard },
];

const Profile = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profile");
  const token = localStorage.getItem("token");

  const { data: profile, isLoading: profileLoading } = useProfile();
  const { data: orders, isLoading: ordersLoading } = useMyOrders();

  useEffect(() => {
    if (!token) {
      navigate("/login", { replace: true });
    }
  }, [token, navigate]);

  if (!token) return null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    navigate("/login", { replace: true });
  };

  // Get delivered/paid orders as "purchases"
  const purchases = orders?.filter(
    (order: any) => order.status === "delivered" || order.paymentStatus === "paid"
  ) || [];

  // Get the last used shipping address
  const lastAddress = orders?.find((o: any) => o.shippingAddress)?.shippingAddress;

  const userInitial = profile?.name?.charAt(0)?.toUpperCase() || "?";
  const memberId = profile?._id?.slice(-8)?.toUpperCase() || "--------";

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-28 pb-16">
      <div className="container mx-auto px-4">
        {/* Header Card */}
        <div
          className="relative overflow-hidden rounded-2xl mb-8 p-8"
          style={{
            background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
          }}
        >
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-[-50%] right-[-20%] w-[500px] h-[500px] rounded-full bg-white/20" />
            <div className="absolute bottom-[-30%] left-[-10%] w-[300px] h-[300px] rounded-full bg-white/10" />
          </div>
          <div className="relative flex flex-col sm:flex-row items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-3xl font-bold text-white border-2 border-white/30 shrink-0">
              {profileLoading ? <FaSpinner className="animate-spin text-xl" /> : userInitial}
            </div>
            <div className="text-center sm:text-right flex-1">
              <h1 className="text-2xl font-bold text-white mb-1">
                {profileLoading ? "جاري التحميل..." : profile?.name || "مستخدم"}
              </h1>
              <p className="text-white/60 text-sm">{profile?.email || ""}</p>
              <div className="flex items-center gap-2 mt-2 justify-center sm:justify-start">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white/80 backdrop-blur-sm">
                  عضو #{memberId}
                </span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-all duration-300 backdrop-blur-sm border border-white/10 hover:border-white/20 cursor-pointer"
            >
              <FaSignOutAlt />
              تسجيل الخروج
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "bg-[#1a1a2e] text-white shadow-lg shadow-[#1a1a2e]/20"
                    : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-100"
                }`}
              >
                <Icon className={isActive ? "text-white" : "text-gray-400"} />
                {tab.label}
                {tab.id === "orders" && orders?.length > 0 && (
                  <span className={`px-2 py-0.5 rounded-full text-xs ${isActive ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"}`}>
                    {orders.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="animate-fadeIn">
          {/* ===== Profile Tab ===== */}
          {activeTab === "profile" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#1a1a2e] flex items-center justify-center">
                    <FaUser className="text-white text-sm" />
                  </div>
                  المعلومات الشخصية
                </h3>
                {profileLoading ? (
                  <div className="flex justify-center py-8">
                    <FaSpinner className="animate-spin text-2xl text-gray-400" />
                  </div>
                ) : (
                  <div className="space-y-4">
                    <InfoRow label="الاسم" value={profile?.name} />
                    <InfoRow label="البريد الإلكتروني" value={profile?.email} />
                    <InfoRow label="الدور" value={profile?.role === "user" ? "مستخدم" : profile?.role === "admin" ? "مدير" : "موظف"} />
                    <InfoRow
                      label="تاريخ التسجيل"
                      value={profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString("ar-LY") : "غير متوفر"}
                    />
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#1a1a2e] flex items-center justify-center">
                    <FaBoxOpen className="text-white text-sm" />
                  </div>
                  إحصائيات سريعة
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <StatCard
                    label="إجمالي الطلبات"
                    value={ordersLoading ? "..." : orders?.length || 0}
                    color="bg-blue-50 text-blue-700"
                  />
                  <StatCard
                    label="المشتريات المكتملة"
                    value={ordersLoading ? "..." : purchases.length}
                    color="bg-emerald-50 text-emerald-700"
                  />
                  <StatCard
                    label="قيد المعالجة"
                    value={ordersLoading ? "..." : orders?.filter((o: any) => o.status === "processing").length || 0}
                    color="bg-amber-50 text-amber-700"
                  />
                  <StatCard
                    label="إجمالي المبلغ"
                    value={ordersLoading ? "..." : `${orders?.reduce((sum: number, o: any) => sum + o.totalAmount, 0)?.toFixed(2) || 0} د.ل`}
                    color="bg-purple-50 text-purple-700"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ===== Orders Tab ===== */}
          {activeTab === "orders" && (
            <div className="space-y-4">
              {ordersLoading ? (
                <div className="bg-white rounded-2xl p-12 flex justify-center border border-gray-100">
                  <FaSpinner className="animate-spin text-3xl text-gray-400" />
                </div>
              ) : !orders || orders.length === 0 ? (
                <EmptyState icon={FaBoxOpen} message="لا توجد طلبات بعد" />
              ) : (
                orders.map((order: any) => (
                  <OrderCard key={order._id} order={order} />
                ))
              )}
            </div>
          )}

          {/* ===== Purchases Tab ===== */}
          {activeTab === "purchases" && (
            <div className="space-y-4">
              {ordersLoading ? (
                <div className="bg-white rounded-2xl p-12 flex justify-center border border-gray-100">
                  <FaSpinner className="animate-spin text-3xl text-gray-400" />
                </div>
              ) : purchases.length === 0 ? (
                <EmptyState icon={FaShoppingBag} message="لا توجد مشتريات مكتملة بعد" />
              ) : (
                purchases.map((order: any) => (
                  <div key={order._id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">طلب #</span>
                        <span className="text-sm font-mono font-medium">{order._id.slice(-8)}</span>
                      </div>
                      <span className="text-sm text-gray-500">
                        {new Date(order.createdAt).toLocaleDateString("ar-LY")}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {order.items.map((item: any, idx: number) => (
                        <div key={idx} className="flex gap-3 items-center p-3 bg-gray-50 rounded-xl">
                          {item.product?.image && (
                            <img
                              src={item.product.image}
                              alt={item.product.title}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">{item.product?.title || "منتج"}</p>
                            <p className="text-xs text-gray-500 mt-1">الكمية: {item.quantity}</p>
                            <p className="text-sm font-bold mt-1">{item.price?.toFixed(2)} د.ل</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                      <span className="text-sm text-gray-500">الإجمالي</span>
                      <span className="font-bold text-lg">{order.totalAmount?.toFixed(2)} د.ل</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ===== Address Tab ===== */}
          {activeTab === "address" && (
            <AddressTab ordersLoading={ordersLoading} lastAddress={lastAddress} />
          )}

          {/* ===== Card Tab ===== */}
          {activeTab === "card" && (
            <CardTab userInitial={userInitial} memberId={memberId} profileName={profile?.name} ordersCount={orders?.length || 0} />
          )}
        </div>
      </div>
    </div>
  );
};

/* ===== Sub-components ===== */

const InfoRow = ({ label, value }: { label: string; value?: string }) => (
  <div className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
    <span className="text-sm text-gray-500">{label}</span>
    <span className="text-sm font-medium">{value || "غير متوفر"}</span>
  </div>
);

const StatCard = ({ label, value, color }: { label: string; value: string | number; color: string }) => (
  <div className={`rounded-xl p-4 ${color}`}>
    <p className="text-2xl font-bold mb-1">{value}</p>
    <p className="text-xs opacity-80">{label}</p>
  </div>
);

const EmptyState = ({ icon: Icon, message }: { icon: any; message: string }) => (
  <div className="bg-white rounded-2xl p-12 flex flex-col items-center justify-center border border-gray-100">
    <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mb-4">
      <Icon className="text-2xl text-gray-300" />
    </div>
    <p className="text-gray-400 text-sm">{message}</p>
  </div>
);

const OrderCard = ({ order }: { order: any }) => {
  const status = statusColors[order.status] || statusColors.pending;
  const payment = paymentStatusColors[order.paymentStatus] || paymentStatusColors.pending;

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center">
            <FaBoxOpen className="text-gray-400" />
          </div>
          <div>
            <p className="font-medium text-sm">طلب #{order._id.slice(-8)}</p>
            <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString("ar-LY")}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${status.bg} ${status.text}`}>
            {status.label}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${payment.bg} ${payment.text}`}>
            {payment.label}
          </span>
        </div>
      </div>

      {/* Items */}
      <div className="space-y-3 mb-4">
        {order.items.map((item: any, idx: number) => (
          <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            {item.product?.image && (
              <img
                src={item.product.image}
                alt={item.product?.title}
                className="w-14 h-14 object-cover rounded-lg"
              />
            )}
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{item.product?.title || "منتج"}</p>
              <div className="flex items-center gap-3 mt-1">
                {item.color && <span className="text-xs text-gray-400">اللون: {item.color}</span>}
                {item.size && <span className="text-xs text-gray-400">المقاس: {item.size}</span>}
                <span className="text-xs text-gray-400">الكمية: {item.quantity}</span>
              </div>
            </div>
            <p className="font-bold text-sm whitespace-nowrap">{item.price?.toFixed(2)} د.ل</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        {order.shippingAddress && (
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <FaMapMarkerAlt />
            <span>{order.shippingAddress.city}, {order.shippingAddress.country}</span>
          </div>
        )}
        <div className="mr-auto">
          <span className="text-sm text-gray-400">الإجمالي: </span>
          <span className="text-lg font-bold">{order.totalAmount?.toFixed(2)} د.ل</span>
        </div>
      </div>
    </div>
  );
};

/* ===== Address Tab Component ===== */
const AddressTab = ({ ordersLoading, lastAddress }: { ordersLoading: boolean; lastAddress: any }) => {
  const savedAddr = JSON.parse(localStorage.getItem("shippingAddress") || "null");
  const initialAddress = savedAddr || lastAddress || null;
  const [isEditing, setIsEditing] = useState(!initialAddress);
  const [address, setAddress] = useState({
    street: initialAddress?.street || "",
    city: initialAddress?.city || "",
    postalCode: initialAddress?.postalCode || "",
    country: initialAddress?.country || "ليبيا",
  });

  const handleSave = () => {
    if (!address.street || !address.city || !address.postalCode || !address.country) {
      toast.error("يرجى ملء جميع الحقول");
      return;
    }
    localStorage.setItem("shippingAddress", JSON.stringify(address));
    setIsEditing(false);
    toast.success("تم حفظ العنوان بنجاح");
  };

  if (ordersLoading) {
    return (
      <div className="bg-white rounded-2xl p-12 flex justify-center border border-gray-100">
        <FaSpinner className="animate-spin text-2xl text-gray-400" />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm max-w-lg">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#1a1a2e] flex items-center justify-center">
            <FaMapMarkerAlt className="text-white text-sm" />
          </div>
          عنوان الشحن
        </h3>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 cursor-pointer"
          >
            <FaEdit /> تعديل
          </button>
        )}
      </div>

      {isEditing ? (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">الشارع</label>
            <input
              type="text"
              value={address.street}
              onChange={(e) => setAddress({ ...address, street: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-[#1a1a2e] transition-colors"
              placeholder="شارع الجمهورية..."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">المدينة</label>
              <input
                type="text"
                value={address.city}
                onChange={(e) => setAddress({ ...address, city: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-[#1a1a2e] transition-colors"
                placeholder="طرابلس"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">الرمز البريدي</label>
              <input
                type="text"
                value={address.postalCode}
                onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-[#1a1a2e] transition-colors"
                placeholder="00218"
                dir="ltr"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">الدولة</label>
            <input
              type="text"
              value={address.country}
              onChange={(e) => setAddress({ ...address, country: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-[#1a1a2e] transition-colors"
              placeholder="ليبيا"
            />
          </div>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-3 bg-[#1a1a2e] text-white rounded-xl font-medium hover:bg-[#16213e] transition-colors cursor-pointer"
          >
            <FaSave /> حفظ العنوان
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <InfoRow label="الشارع" value={address.street} />
          <InfoRow label="المدينة" value={address.city} />
          <InfoRow label="الرمز البريدي" value={address.postalCode} />
          <InfoRow label="الدولة" value={address.country} />
        </div>
      )}
    </div>
  );
};

/* ===== Card Tab Component ===== */
const CardTab = ({ userInitial, memberId, profileName, ordersCount }: { userInitial: string; memberId: string; profileName?: string; ordersCount: number }) => {
  const savedCard = JSON.parse(localStorage.getItem("paymentCard") || "null");
  const [isEditing, setIsEditing] = useState(false);
  const [card, setCard] = useState({
    cardNumber: savedCard?.cardNumber || "",
    cardName: savedCard?.cardName || "",
    expiry: savedCard?.expiry || "",
  });

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(" ") : value;
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\D/g, "");
    if (v.length >= 2) return v.substring(0, 2) + "/" + v.substring(2, 4);
    return v;
  };

  const handleSave = () => {
    const cleanNumber = card.cardNumber.replace(/\s/g, "");
    if (!cleanNumber || cleanNumber.length < 16) {
      toast.error("يرجى إدخال رقم بطاقة صحيح");
      return;
    }
    if (!card.cardName) {
      toast.error("يرجى إدخال اسم حامل البطاقة");
      return;
    }
    if (!card.expiry || !/^\d{2}\/\d{2}$/.test(card.expiry)) {
      toast.error("يرجى إدخال تاريخ انتهاء صحيح");
      return;
    }
    localStorage.setItem("paymentCard", JSON.stringify(card));
    setIsEditing(false);
    toast.success("تم حفظ البطاقة بنجاح");
  };

  const maskedNumber = card.cardNumber
    ? "•••• •••• •••• " + card.cardNumber.replace(/\s/g, "").slice(-4)
    : "";

  return (
    <div className="max-w-md mx-auto space-y-6">
      {/* Membership Card */}
      <div
        className="relative overflow-hidden rounded-2xl p-8 text-white shadow-2xl"
        style={{
          background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)",
          aspectRatio: "1.6/1",
        }}
      >
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-[-20%] right-[-10%] w-[250px] h-[250px] rounded-full bg-white/5" />
          <div className="absolute bottom-[-30%] left-[-15%] w-[300px] h-[300px] rounded-full bg-white/5" />
        </div>
        <div className="relative h-full flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs text-white/50 tracking-widest uppercase mb-1">بطاقة العضوية</h4>
              <h3 className="text-xl font-bold" style={{ color: "#C9A84C" }}>شياكتك</h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#8B6914] flex items-center justify-center text-lg font-bold shadow-lg">
              {userInitial}
            </div>
          </div>
          <div className="mt-6">
            <p className="text-xs text-white/40 mb-1">رقم العضوية</p>
            <p className="text-2xl font-mono tracking-[0.3em] text-white/90">
              {memberId.match(/.{1,4}/g)?.join(" ") || memberId}
            </p>
          </div>
          <div className="flex items-end justify-between mt-6">
            <div>
              <p className="text-xs text-white/40 mb-1">الاسم</p>
              <p className="text-sm font-medium text-white/90">{profileName || "---"}</p>
            </div>
            <div className="text-left">
              <p className="text-xs text-white/40 mb-1">الطلبات</p>
              <p className="text-sm font-bold" style={{ color: "#C9A84C" }}>{ordersCount}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Card Section */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#1a1a2e] flex items-center justify-center">
              <FaCreditCard className="text-white text-sm" />
            </div>
            بطاقة الدفع
          </h3>
          {savedCard && !isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              <FaEdit /> تعديل
            </button>
          )}
        </div>

        {!savedCard && !isEditing ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mx-auto mb-4">
              <FaCreditCard className="text-2xl text-gray-300" />
            </div>
            <p className="text-gray-400 text-sm mb-4">لا توجد بطاقة دفع محفوظة</p>
            <button
              onClick={() => setIsEditing(true)}
              className="px-6 py-2.5 bg-[#1a1a2e] text-white rounded-xl text-sm font-medium hover:bg-[#16213e] transition-colors cursor-pointer"
            >
              إضافة بطاقة
            </button>
          </div>
        ) : isEditing ? (
          <div className="space-y-4">
            {/* Mini card preview */}
            <div
              className="relative overflow-hidden rounded-xl p-4 text-white"
              style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%)" }}
            >
              <div className="flex items-center justify-between mb-3">
                <FaCreditCard className="text-white/50" />
                <FaLock className="text-xs text-white/30" />
              </div>
              <p className="font-mono text-sm tracking-widest text-white/80 mb-3">
                {card.cardNumber || "•••• •••• •••• ••••"}
              </p>
              <div className="flex justify-between text-xs text-white/50">
                <span>{card.cardName || "---"}</span>
                <span>{card.expiry || "MM/YY"}</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">رقم البطاقة</label>
              <input
                type="text"
                value={card.cardNumber}
                onChange={(e) => setCard({ ...card, cardNumber: formatCardNumber(e.target.value) })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-[#1a1a2e] transition-colors font-mono"
                placeholder="0000 0000 0000 0000"
                maxLength={19}
                dir="ltr"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">اسم حامل البطاقة</label>
              <input
                type="text"
                value={card.cardName}
                onChange={(e) => setCard({ ...card, cardName: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-[#1a1a2e] transition-colors"
                placeholder="الاسم كما هو على البطاقة"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">تاريخ الانتهاء</label>
              <input
                type="text"
                value={card.expiry}
                onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-[#1a1a2e] transition-colors font-mono"
                placeholder="MM/YY"
                maxLength={5}
                dir="ltr"
              />
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
              <FaLock />
              <span>بياناتك محمية ومشفرة</span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-6 py-3 bg-[#1a1a2e] text-white rounded-xl font-medium hover:bg-[#16213e] transition-colors cursor-pointer"
              >
                <FaSave /> حفظ البطاقة
              </button>
              {savedCard && (
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setCard({
                      cardNumber: savedCard.cardNumber,
                      cardName: savedCard.cardName,
                      expiry: savedCard.expiry,
                    });
                  }}
                  className="px-6 py-3 text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
                >
                  إلغاء
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <InfoRow label="رقم البطاقة" value={maskedNumber} />
            <InfoRow label="حامل البطاقة" value={card.cardName} />
            <InfoRow label="تاريخ الانتهاء" value={card.expiry} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
