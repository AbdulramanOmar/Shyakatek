import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store/index";
import { clearCart } from "../store/cart/cartSlice";
import { useCreateOrder, useCreateCheckoutSession } from "../lib/queries";
import { toast } from "react-toastify";
import riyal from "../assets/riyal.svg";
import {
  FaMapMarkerAlt,
  FaCreditCard,
  FaCheckCircle,
  FaShoppingBag,
  FaSpinner,
  FaLock,
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";
import { SiStripe } from "react-icons/si";

const steps = [
  { id: 1, label: "العنوان", icon: FaMapMarkerAlt },
  { id: 2, label: "التأكيد والدفع", icon: FaCreditCard },
];

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cart = useSelector((state: RootState) => state.cart);
  const token = localStorage.getItem("token");

  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"stripe" | "cash">("stripe");

  const safeParse = (key: string) => {
    try {
      const item = localStorage.getItem(key);
      return item && item !== "undefined" ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  };

  const savedAddress = safeParse("shippingAddress");
  const [address, setAddress] = useState({
    street: savedAddress?.street || "",
    city: savedAddress?.city || "",
    postalCode: savedAddress?.postalCode || "",
    country: savedAddress?.country || "ليبيا",
  });

  const cartItems = cart?.items || [];
  const totalPrice = cart?.totalPrice || 0;

  const createOrderMutation = useCreateOrder();
  const createCheckoutMutation = useCreateCheckoutSession();
  const orderCompletedRef = useRef(false);

  useEffect(() => {
    if (!token) {
      toast.error("يرجى تسجيل الدخول أولاً");
      navigate("/login", { replace: true });
      return;
    }
    if (!orderCompletedRef.current && cartItems.length === 0) {
      navigate("/cart", { replace: true });
    }
  }, [token, cartItems.length, navigate]);

  const validateAddress = () => {
    if (!address.street.trim() || !address.city.trim() || !address.postalCode.trim() || !address.country.trim()) {
      toast.error("يرجى ملء جميع حقول العنوان");
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (currentStep === 1 && !validateAddress()) return;
    if (currentStep === 1) {
      localStorage.setItem("shippingAddress", JSON.stringify(address));
    }
    setCurrentStep((prev) => Math.min(prev + 1, 2));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handlePlaceOrder = async () => {
    if (!validateAddress()) {
      setCurrentStep(1);
      return;
    }

    setIsProcessing(true);
    try {
      const cartSignature = cartItems
        .map((i) => `${i.id}:${i.size || ""}:${i.quantity}`)
        .join("|");
      const savedPending = (() => {
        try {
          const raw = sessionStorage.getItem("pendingStripeOrder");
          return raw ? JSON.parse(raw) : null;
        } catch {
          return null;
        }
      })();

      if (paymentMethod === "stripe") {
        let orderId =
          savedPending && savedPending.signature === cartSignature
            ? savedPending.orderId
            : null;

        if (!orderId) {
          const orderData = {
            items: cartItems.map((item) => ({
              product: item.id,
              quantity: item.quantity,
              color: item.color,
              size: item.size,
            })),
            shippingAddress: address,
            paymentMethod: "stripe",
          };
          const order = await createOrderMutation.mutateAsync(orderData);
          orderId = order._id;
          sessionStorage.setItem(
            "pendingStripeOrder",
            JSON.stringify({ orderId, signature: cartSignature })
          );
        }

        // Create Stripe Checkout Session (keep cart until Stripe verifies payment on success page)
        const { url } = await createCheckoutMutation.mutateAsync(orderId);
        window.location.href = url;
      } else {
        // Cash on delivery
        const orderData = {
          items: cartItems.map((item) => ({
            product: item.id,
            quantity: item.quantity,
            color: item.color,
            size: item.size,
          })),
          shippingAddress: address,
          paymentMethod: "cash",
        };
        const order = await createOrderMutation.mutateAsync(orderData);
        sessionStorage.removeItem("pendingStripeOrder");
        orderCompletedRef.current = true;
        dispatch(clearCart());
        toast.success("تم الطلب بنجاح! سيتم الدفع عند التوصيل 🎉");
        navigate(`/checkout/success?orderId=${order._id}&method=cash`, { replace: true });
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "حدث خطأ أثناء إتمام الطلب");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-28 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Steps Header */}
        <div className="flex items-center justify-center gap-0 mb-10">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;
            return (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? "bg-[#1a1a2e] text-white shadow-lg shadow-[#1a1a2e]/20"
                        : isCompleted
                        ? "bg-emerald-500 text-white"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {isCompleted ? <FaCheckCircle /> : <Icon />}
                  </div>
                  <span
                    className={`text-xs mt-2 font-medium ${
                      isActive ? "text-[#1a1a2e]" : isCompleted ? "text-emerald-500" : "text-gray-400"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-16 sm:w-24 h-0.5 mx-2 mb-5 transition-colors ${
                      currentStep > step.id ? "bg-emerald-500" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 lg:p-8 border border-gray-100 shadow-sm animate-fadeIn">
              {/* ===== Step 1: Address ===== */}
              {currentStep === 1 && (
                <>
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#1a1a2e] flex items-center justify-center">
                      <FaMapMarkerAlt className="text-white text-sm" />
                    </div>
                    عنوان الشحن
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">الشارع / العنوان التفصيلي</label>
                      <input
                        type="text"
                        value={address.street}
                        onChange={(e) => setAddress({ ...address, street: e.target.value })}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-[#1a1a2e] transition-colors"
                        placeholder="مثال: شارع الجمهورية، بالقرب من..."
                      />
                    </div>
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
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">الدولة</label>
                      <input
                        type="text"
                        value={address.country}
                        onChange={(e) => setAddress({ ...address, country: e.target.value })}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-[#1a1a2e] transition-colors"
                        placeholder="ليبيا"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* ===== Step 2: Confirm & Pay ===== */}
              {currentStep === 2 && (
                <>
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#1a1a2e] flex items-center justify-center">
                      <FaCheckCircle className="text-white text-sm" />
                    </div>
                    تأكيد الطلب والدفع
                  </h2>

                  {/* Address Summary */}
                  <div className="bg-gray-50 rounded-xl p-4 mb-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-sm flex items-center gap-2">
                        <FaMapMarkerAlt className="text-gray-400" /> عنوان الشحن
                      </h4>
                      <button
                        onClick={() => setCurrentStep(1)}
                        className="text-xs text-blue-600 hover:underline cursor-pointer"
                      >
                        تعديل
                      </button>
                    </div>
                    <p className="text-sm text-gray-600">
                      {address.street}، {address.city}، {address.postalCode}، {address.country}
                    </p>
                  </div>

                  {/* Items Summary */}
                  <div className="bg-gray-50 rounded-xl p-4 mb-6">
                    <h4 className="font-medium text-sm flex items-center gap-2 mb-3">
                      <FaShoppingBag className="text-gray-400" /> المنتجات ({cartItems.length})
                    </h4>
                    <div className="space-y-3">
                      {cartItems.map((item, idx) => (
                        <div key={item.cartItemId || `${item.id}-${item.size}-${idx}`} className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{item.title}</p>
                            <p className="text-xs text-gray-400">
                              {item.color} • {item.size} • الكمية: {item.quantity}
                            </p>
                          </div>
                          <p className="text-sm font-bold whitespace-nowrap flex items-center gap-1">
                            {(item.price * item.quantity).toFixed(2)}
                            <img src={riyal} className="w-4" alt="riyal" />
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Payment Method Selection */}
                  <div className="mb-6">
                    <h4 className="font-medium text-sm mb-3 flex items-center gap-2">
                      <FaCreditCard className="text-gray-400" /> اختر طريقة الدفع
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {/* Stripe Option */}
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("stripe")}
                        className={`relative p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer text-right ${
                          paymentMethod === "stripe"
                            ? "border-[#635BFF] bg-[#635BFF]/5 shadow-sm"
                            : "border-gray-200 hover:border-gray-300 bg-white"
                        }`}
                      >
                        {paymentMethod === "stripe" && (
                          <div className="absolute top-2 left-2 w-5 h-5 rounded-full bg-[#635BFF] flex items-center justify-center">
                            <FaCheckCircle className="text-white text-xs" />
                          </div>
                        )}
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 rounded-lg bg-[#635BFF] flex items-center justify-center">
                            <SiStripe className="text-white text-lg" />
                          </div>
                          <div>
                            <p className="font-semibold text-sm">الدفع الإلكتروني</p>
                            <p className="text-xs text-gray-400">Visa, Mastercard, Apple Pay</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 mt-2">
                          <FaLock className="text-[10px] text-gray-400" />
                          <span className="text-[10px] text-gray-400">دفع آمن عبر Stripe</span>
                        </div>
                      </button>

                      {/* Cash Option */}
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("cash")}
                        className={`relative p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer text-right ${
                          paymentMethod === "cash"
                            ? "border-emerald-500 bg-emerald-50 shadow-sm"
                            : "border-gray-200 hover:border-gray-300 bg-white"
                        }`}
                      >
                        {paymentMethod === "cash" && (
                          <div className="absolute top-2 left-2 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                            <FaCheckCircle className="text-white text-xs" />
                          </div>
                        )}
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 rounded-lg bg-emerald-500 flex items-center justify-center">
                            <span className="text-white text-lg">💵</span>
                          </div>
                          <div>
                            <p className="font-semibold text-sm">الدفع عند التوصيل</p>
                            <p className="text-xs text-gray-400">نقداً عند استلام الطلب</p>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Stripe Info Banner */}
                  {paymentMethod === "stripe" && (
                    <div className="bg-gradient-to-r from-[#635BFF]/5 to-[#0A2540]/5 rounded-xl p-4 border border-[#635BFF]/10">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#635BFF] flex items-center justify-center shrink-0 mt-0.5">
                          <FaLock className="text-white text-xs" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#0A2540] mb-1">دفع آمن ومشفر</p>
                          <p className="text-xs text-gray-500 leading-relaxed">
                            سيتم توجيهك إلى صفحة Stripe الآمنة لإتمام الدفع. 
                            بياناتك محمية بالكامل ولا يتم تخزين أي معلومات للبطاقة على خوادمنا.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
                {currentStep > 1 ? (
                  <button
                    onClick={handleBack}
                    className="flex items-center gap-2 px-5 py-2.5 text-gray-600 hover:text-gray-800 font-medium transition-colors cursor-pointer"
                  >
                    <FaArrowRight />
                    رجوع
                  </button>
                ) : (
                  <div />
                )}
                {currentStep < 2 ? (
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-2 px-8 py-3 bg-[#1a1a2e] text-white rounded-xl font-medium hover:bg-[#16213e] transition-colors cursor-pointer"
                  >
                    التالي
                    <FaArrowLeft />
                  </button>
                ) : (
                  <button
                    onClick={handlePlaceOrder}
                    disabled={isProcessing}
                    className={`flex items-center gap-2 px-8 py-3 text-white rounded-xl font-medium transition-all duration-200 disabled:opacity-60 cursor-pointer ${
                      paymentMethod === "stripe"
                        ? "bg-[#635BFF] hover:bg-[#5851DB] shadow-lg shadow-[#635BFF]/25"
                        : "bg-emerald-600 hover:bg-emerald-700"
                    }`}
                  >
                    {isProcessing ? (
                      <>
                        <FaSpinner className="animate-spin" />
                        جاري المعالجة...
                      </>
                    ) : paymentMethod === "stripe" ? (
                      <>
                        <SiStripe className="text-lg" />
                        الدفع عبر Stripe
                      </>
                    ) : (
                      <>
                        <FaCheckCircle />
                        تأكيد الطلب
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm sticky top-28">
              <h3 className="text-lg font-bold mb-4">ملخص الطلب</h3>
              <div className="space-y-3 mb-4">
                {cartItems.map((item, idx) => (
                  <div key={item.cartItemId || `${item.id}-${item.size}-${idx}`} className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.title}</p>
                      <p className="text-xs text-gray-400">×{item.quantity}</p>
                    </div>
                    <p className="text-sm font-bold whitespace-nowrap flex items-center gap-1">
                      {(item.price * item.quantity).toFixed(2)}
                      <img src={riyal} className="w-3" alt="riyal" />
                    </p>
                  </div>
                ))}
              </div>
              <hr className="border-gray-100 my-4" />
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">المجموع الفرعي</span>
                  <span className="flex items-center gap-1">
                    {totalPrice.toFixed(2)} <img src={riyal} className="w-3" alt="riyal" />
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">الشحن</span>
                  <span className="text-emerald-600 font-medium">مجاناً</span>
                </div>
              </div>
              <hr className="border-gray-100 my-4" />
              <div className="flex items-center justify-between">
                <span className="font-bold text-lg">الإجمالي</span>
                <span className="font-bold text-lg flex items-center gap-1">
                  {totalPrice.toFixed(2)} <img src={riyal} className="w-4" alt="riyal" />
                </span>
              </div>

              {/* Payment method badge */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium ${
                  paymentMethod === "stripe" 
                    ? "bg-[#635BFF]/10 text-[#635BFF]" 
                    : "bg-emerald-50 text-emerald-600"
                }`}>
                  {paymentMethod === "stripe" ? (
                    <>
                      <SiStripe /> الدفع الإلكتروني
                    </>
                  ) : (
                    <>💵 الدفع عند التوصيل</>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;