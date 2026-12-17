import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearCart } from "../store/cart/cartSlice";
import { useVerifyPayment } from "../lib/queries";
import { FaCheckCircle, FaSpinner, FaShoppingBag, FaHome } from "react-icons/fa";
import { SiStripe } from "react-icons/si";

const CheckoutSuccess = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("orderId") || "";
  const sessionId = searchParams.get("session_id") || "";
  const method = searchParams.get("method");
  const isCash = method === "cash";

  const verifyMutation = useVerifyPayment();
  const [paymentData, setPaymentData] = useState<any>(null);
  const [verifyError, setVerifyError] = useState<string>("");
  const [showContent, setShowContent] = useState(false);

  const runVerification = () => {
    if (!sessionId || isCash) return;
    setVerifyError("");
    verifyMutation.mutate(sessionId, {
      onSuccess: (data) => {
        setPaymentData(data);
        if (data?.paymentStatus === "paid") {
          dispatch(clearCart());
          sessionStorage.removeItem("pendingStripeOrder");
        }
      },
      onError: (err: any) => {
        setVerifyError(
          err?.response?.data?.message || "تعذر التحقق من حالة الدفع"
        );
      },
    });
  };

  useEffect(() => {
    if (isCash) {
      dispatch(clearCart());
      sessionStorage.removeItem("pendingStripeOrder");
    } else if (sessionId) {
      runVerification();
    } else {
      setVerifyError("معرف جلسة الدفع غير موجود");
    }

    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const isLoading = verifyMutation.isPending;
  const isPaid = isCash || paymentData?.paymentStatus === "paid";
  const isFailed =
    !isLoading &&
    !isCash &&
    (!!verifyError || (paymentData && paymentData.paymentStatus !== "paid"));

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-28 pb-16 flex items-center justify-center px-4">
      <div
        className={`bg-white rounded-3xl p-8 sm:p-10 max-w-md w-full text-center border border-gray-100 shadow-xl transition-all duration-700 ${
          showContent ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
        }`}
      >
        {isLoading ? (
          <div className="py-10">
            <FaSpinner className="text-4xl text-[#635BFF] animate-spin mx-auto mb-4" />
            <p className="text-gray-500 font-medium">جاري التحقق من حالة الدفع...</p>
            <p className="text-xs text-gray-400 mt-2">يرجى الانتظار بضع ثوانٍ</p>
          </div>
        ) : isPaid ? (
          <>
            {/* Success Animation */}
            <div className="relative mx-auto mb-6 w-24 h-24">
              <div className="absolute inset-0 rounded-full bg-emerald-100 animate-ping opacity-20" />
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-200">
                <FaCheckCircle className="text-4xl text-white" />
              </div>
            </div>

            <h2 className="text-2xl font-bold mb-2 text-gray-900">
              {isCash ? "تم استلام طلبك بنجاح! 🎉" : "تم الدفع بنجاح! 🎉"}
            </h2>
            <p className="text-gray-500 mb-1">
              {isCash ? "سيتم تحصيل المبلغ نقداً عند التوصيل" : "شكراً لك على طلبك"}
            </p>

            {/* Order ID */}
            <div className="bg-gray-50 rounded-xl py-3 px-4 mb-6 mt-4 inline-block">
              <p className="text-xs text-gray-400 mb-1">رقم الطلب</p>
              <p className="font-mono font-bold text-gray-700 text-lg tracking-wide">
                #{orderId.slice(-8).toUpperCase()}
              </p>
            </div>

            {/* Payment Method Badge */}
            <div className="flex justify-center mb-6">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                isCash 
                  ? "bg-emerald-50 text-emerald-600" 
                  : "bg-[#635BFF]/10 text-[#635BFF]"
              }`}>
                {isCash ? (
                  <>💵 الدفع عند التوصيل</>
                ) : (
                  <>
                    <SiStripe /> تم الدفع عبر Stripe
                  </>
                )}
              </div>
            </div>

            {/* Payment Details */}
            {paymentData && !isCash && (
              <div className="bg-gray-50 rounded-xl p-4 mb-6 text-right">
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-bold text-gray-700">{paymentData.totalAmount?.toFixed(2)} د.ل</span>
                  <span className="text-gray-500">المبلغ</span>
                </div>
                {paymentData.paymentId && (
                  <div className="flex justify-between text-sm">
                    <span className="font-mono text-xs text-gray-500">{paymentData.paymentId.slice(0, 20)}...</span>
                    <span className="text-gray-500">معرف العملية</span>
                  </div>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              <button
                onClick={() => navigate("/profile")}
                className="w-full py-3.5 bg-[#1a1a2e] text-white rounded-xl font-medium hover:bg-[#16213e] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#1a1a2e]/10"
              >
                <FaShoppingBag className="text-sm" />
                تتبع الطلب
              </button>
              <button
                onClick={() => navigate("/shop")}
                className="w-full py-3.5 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <FaHome className="text-sm" />
                متابعة التسوق
              </button>
            </div>
          </>
        ) : isFailed ? (
          // Payment not successful
          <div className="py-6">
            <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">❌</span>
            </div>
            <p className="text-gray-700 font-semibold mb-2">لم يتم تأكيد الدفع</p>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              {verifyError || "لم يتم إتمام عملية الدفع. يمكنك المحاولة مرة أخرى."}
            </p>
            <div className="flex flex-col gap-3">
              {sessionId && (
                <button
                  onClick={runVerification}
                  className="w-full py-3.5 bg-[#1a1a2e] text-white rounded-xl font-medium hover:bg-[#16213e] transition-all duration-200 cursor-pointer"
                >
                  إعادة التحقق من الدفع
                </button>
              )}
              <button
                onClick={() => navigate("/checkout")}
                className="w-full py-3.5 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-all duration-200 cursor-pointer"
              >
                العودة لصفحة الدفع
              </button>
            </div>
          </div>
        ) : (
          // Loading / waiting state
          <div className="py-10">
            <FaSpinner className="text-4xl text-[#635BFF] animate-spin mx-auto mb-4" />
            <p className="text-gray-500 font-medium">جاري التحقق...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutSuccess;
