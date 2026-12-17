import { useState } from "react";
import { toast } from "react-toastify";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("يرجى إدخال بريدك الإلكتروني");
      return;
    }
    toast.success("تم الاشتراك في النشرة البريدية بنجاح");
    setEmail("");
  };

  return (
    <section className="container px-[10px] z-20 relative -mb-[95px]">
      <div className="bg-black rounded-[20px] flex items-center justify-between gap-6 flex-col md:flex-row py-10 px-6 sm:px-10 shadow-xl">
        <div className="flex-1 text-center md:text-right">
          <span className="inline-block text-xs font-bold text-gray-300 mb-2">
            عروض حصرية للمشتركين
          </span>
          <h2 className="lg:text-4xl text-2xl font-extrabold text-white leading-snug">
            ابقَ على اطلاع بأحدث عروضنا وتشكيلاتنا
          </h2>
        </div>

        <form onSubmit={handleSubscribe} className="w-full md:w-[360px] space-y-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="أدخل بريدك الإلكتروني"
            dir="ltr"
            className="block w-full rounded-[20px] px-5 py-3 bg-white text-black text-sm focus:outline-none"
          />
          <button
            type="submit"
            className="block w-full rounded-[20px] px-5 py-3 text-center bg-white hover:bg-primary text-black font-extrabold text-sm transition-colors cursor-pointer"
          >
            اشترك في نشرتنا البريدية
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
