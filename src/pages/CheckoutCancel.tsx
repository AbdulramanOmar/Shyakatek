import { useNavigate, useSearchParams } from "react-router-dom";
import { FaTimesCircle, FaRedo, FaHome, FaSpinner } from "react-icons/fa";
import { SiStripe } from "react-icons/si";
import { useCreateCheckoutSession } from "../lib/queries";
import { toast } from "react-toastify";

const CheckoutCancel = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("orderId") || "";
  const createCheckoutMutation = useCreateCheckoutSession();

  const handleRetryStripe = async () => {
    if (!orderId) {
      navigate("/checkout");
      return;
    }
    try {
      const { url } = await createCheckoutMutation.mutateAsync(orderId);
      window.location.href = url;
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "تعذر إعادة فتح جلسة الدفع");
      navigate("/checkout");
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-28 pb-16 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl p-8 sm:p-10 max-w-md w-full text-center border border-gray-100 shadow-xl">
        {/* Cancel Icon */}
        <div className="relative mx-auto mb-6 w-24 h-24">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-lg shadow-red-200">
            <FaTimesCircle className="text-4xl text-white" />
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-2 text-gray-900">تم إلغاء الدفع</h2>
        <p className="text-gray-500 mb-6 leading-relaxed">
          لم يتم خصم أي مبلغ من حسابك.
          <br />
          يمكنك إعادة المحاولة مباشرة أو تغيير طريقة الدفع.
        </p>

        {/* Order Reference */}
        {orderId && (
          <div className="bg-gray-50 rounded-xl py-3 px-4 mb-6 inline-block">
            <p className="text-xs text-gray-400 mb-1">رقم الطلب</p>
            <p className="font-mono font-bold text-gray-700">#{orderId.slice(-8).toUpperCase()}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          {orderId && (
            <button
              onClick={handleRetryStripe}
              disabled={createCheckoutMutation.isPending}
              className="w-full py-3.5 bg-[#635BFF] text-white rounded-xl font-medium hover:bg-[#5851DB] disabled:opacity-60 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#635BFF]/20"
            >
              {createCheckoutMutation.isPending ? (
                <FaSpinner className="animate-spin text-sm" />
              ) : (
                <SiStripe className="text-base" />
              )}
              إعادة الدفع عبر Stripe
            </button>
          )}
          <button
            onClick={() => navigate("/checkout")}
            className="w-full py-3.5 bg-[#1a1a2e] text-white rounded-xl font-medium hover:bg-[#16213e] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#1a1a2e]/10"
          >
            <FaRedo className="text-sm" />
            العودة لصفحة الدفع
          </button>
          <button
            onClick={() => navigate("/shop")}
            className="w-full py-3.5 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
          >
            <FaHome className="text-sm" />
            العودة للمتجر
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutCancel;
