import { useState } from "react";
import { Outlet, Navigate, useLocation, Link } from "react-router-dom";
import Sidebar from "./Sidebar";
import { FiMenu, FiExternalLink } from "react-icons/fi";

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": {
    title: "نظرة عامة",
    subtitle: "ملخص الأداء والمبيعات والطلبات في المتجر",
  },
  "/dashboard/products": {
    title: "إدارة المنتجات",
    subtitle: "إضافة وتعديل وحذف المنتجات والمواصفات والأسئلة الشائعة",
  },
  "/dashboard/orders": {
    title: "إدارة الطلبات",
    subtitle: "متابعة حالات الطلبات وتأكيد تحصيل المدفوعات عند التوصيل",
  },
  "/dashboard/payments": {
    title: "إدارة المدفوعات",
    subtitle: "مراقبة معاملات Stripe والدفع عند التوصيل وتحديث حالاتها",
  },
  "/dashboard/users": {
    title: "إدارة المستخدمين",
    subtitle: "عرض حسابات العملاء وتفاصيلهم وسجل طلباتهم",
  },
  "/dashboard/staff": {
    title: "إدارة الموظفين",
    subtitle: "إدارة صلاحيات المديرين والموظفين في لوحة التحكم",
  },
};

const LayoutDashborad = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token || (role !== "admin" && role !== "staff")) {
    return <Navigate to="/dashboard/login" replace />;
  }

  const user = (() => {
    try {
      const raw = localStorage.getItem("user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  })();

  const pageInfo = pathname.startsWith("/dashboard/users/")
    ? {
        title: "تفاصيل المستخدم",
        subtitle: "عرض الملف الشخصي والإحصائيات وسجل الطلبات الكامل",
      }
    : PAGE_TITLES[pathname] || PAGE_TITLES["/dashboard"];
  const userName = user?.name || "مسؤول النظام";
  const initial = userName.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex text-slate-900">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
                aria-label="فتح القائمة"
              >
                <FiMenu className="text-xl" />
              </button>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-bold text-slate-900 truncate">
                  {pageInfo.title}
                </h1>
                <p className="text-xs text-slate-500 hidden sm:block truncate">
                  {pageInfo.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/"
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <FiExternalLink className="text-sm" />
                عرض المتجر
              </Link>

              <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/80 rounded-2xl px-3 py-1.5">
                <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center text-sm font-bold shrink-0">
                  {initial}
                </div>
                <div className="hidden md:block text-right leading-tight">
                  <p className="text-xs font-bold text-slate-900">{userName}</p>
                  <p className="text-[11px] text-amber-600 font-semibold">
                    {role === "admin" ? "مدير النظام" : "موظف"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default LayoutDashborad;
